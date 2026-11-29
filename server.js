const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const rooms = {};

function generateRoomCode() {
  return Math.random().toString(36).substring(2, 6).toUpperCase();
}

io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  socket.on('createRoom', (playerData) => {
    const roomCode = generateRoomCode();
    rooms[roomCode] = {
      code: roomCode,
      host: socket.id,
      started: false,
      players: {},
      traps: [],
      finishedOrder: []
    };
    joinPlayerToRoom(socket, roomCode, playerData);
  });

  socket.on('joinRoom', ({ roomCode, playerData }) => {
    const code = roomCode.toUpperCase().trim();
    if (!rooms[code]) {
      socket.emit('roomError', 'Room not found! Check the code.');
      return;
    }
    if (rooms[code].started) {
      socket.emit('roomError', 'Race already in progress!');
      return;
    }
    if (Object.keys(rooms[code].players).length >= 6) {
      socket.emit('roomError', 'Room is full (Max 6 players)!');
      return;
    }
    joinPlayerToRoom(socket, code, playerData);
  });

  function joinPlayerToRoom(socket, roomCode, playerData) {
    socket.join(roomCode);
    socket.roomCode = roomCode;

    const slotIndex = Object.keys(rooms[roomCode].players).length;
    rooms[roomCode].players[socket.id] = {
      id: socket.id,
      name: playerData.name || `Racer_${slotIndex + 1}`,
      skin: playerData.skin || 'red',
      upgrades: playerData.upgrades || { engine: 1, turbo: 1, armor: 1 },
      consumable: playerData.consumable || null,
      ready: false,
      slot: slotIndex,
      x: 0,
      y: 0,
      z: 0,
      rotation: 0,
      lap: 1,
      finished: false
    };

    socket.emit('roomJoined', {
      roomCode,
      playerId: socket.id,
      room: rooms[roomCode]
    });

    io.to(roomCode).emit('roomUpdated', rooms[roomCode]);
  }

  socket.on('toggleReady', () => {
    const room = rooms[socket.roomCode];
    if (!room || !room.players[socket.id]) return;

    room.players[socket.id].ready = !room.players[socket.id].ready;
    io.to(socket.roomCode).emit('roomUpdated', room);

    const playerList = Object.values(room.players);
    const allReady = playerList.length >= 1 && playerList.every(p => p.ready);

    if (allReady && !room.started) {
      room.started = true;
      room.traps = [];
      room.finishedOrder = [];
      io.to(socket.roomCode).emit('raceStarting', room);
    }
  });

  socket.on('playerMove', (state) => {
    const room = rooms[socket.roomCode];
    if (!room || !room.players[socket.id]) return;

    const p = room.players[socket.id];
    p.x = state.x;
    p.y = state.y;
    p.z = state.z;
    p.rotation = state.rotation;
    p.drift = state.drift;
    p.boosting = state.boosting;
    p.shielded = state.shielded;
    p.lap = state.lap;

    socket.to(socket.roomCode).emit('playerMoved', {
      id: socket.id,
      ...state
    });
  });

  socket.on('spawnTrap', (trapData) => {
    const room = rooms[socket.roomCode];
    if (!room) return;
    const trap = {
      id: `${socket.id}_${Date.now()}`,
      ownerId: socket.id,
      type: trapData.type,
      x: trapData.x,
      z: trapData.z
    };
    room.traps.push(trap);
    io.to(socket.roomCode).emit('trapSpawned', trap);
  });

  socket.on('removeTrap', (trapId) => {
    const room = rooms[socket.roomCode];
    if (!room) return;
    room.traps = room.traps.filter(t => t.id !== trapId);
    io.to(socket.roomCode).emit('trapRemoved', trapId);
  });

  socket.on('fireSkill', (skillData) => {
    const room = rooms[socket.roomCode];
    if (!room) return;
    io.to(socket.roomCode).emit('skillFired', {
      attackerId: socket.id,
      ...skillData
    });
  });

  socket.on('hitConfirmed', ({ attackerId, targetId, skillType }) => {
    const room = rooms[socket.roomCode];
    if (!room) return;
    io.to(socket.roomCode).emit('playerHit', {
      attackerId,
      targetId,
      skillType
    });
  });

  socket.on('playerFinished', () => {
    const room = rooms[socket.roomCode];
    if (!room || !room.players[socket.id]) return;
    const player = room.players[socket.id];
    if (player.finished) return;

    player.finished = true;
    room.finishedOrder.push({
      id: socket.id,
      name: player.name,
      rank: room.finishedOrder.length + 1
    });

    io.to(socket.roomCode).emit('raceStandings', room.finishedOrder);

    const allDone = Object.values(room.players).every(p => p.finished);
    if (allDone) {
      room.started = false;
      Object.values(room.players).forEach(p => {
        p.ready = false;
        p.finished = false;
      });
      setTimeout(() => {
        if (rooms[socket.roomCode]) {
          io.to(socket.roomCode).emit('returnToLobby', rooms[socket.roomCode]);
        }
      }, 5000);
    }
  });

  socket.on('disconnect', () => {
    const code = socket.roomCode;
    if (code && rooms[code]) {
      delete rooms[code].players[socket.id];
      if (Object.keys(rooms[code].players).length === 0) {
        delete rooms[code];
      } else {
        if (rooms[code].host === socket.id) {
          rooms[code].host = Object.keys(rooms[code].players)[0];
        }
        io.to(code).emit('roomUpdated', rooms[code]);
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Crazy Kart Server running at http://localhost:${PORT}`);
});