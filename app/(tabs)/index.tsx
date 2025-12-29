import React, { useEffect, useState } from 'react';
import { Alert, Button, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  // --- STATE ---
  const [molePosition, setMolePosition] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30); // 30 second rounds
  const [gameActive, setGameActive] = useState(false); // Is the game running?

  // --- GAME ENGINE ---
  
  // 1. The Game Timer (Counts down from 30)
  useEffect(() => {
    let timer;
    if (gameActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Game Over Logic
      setGameActive(false);
      Alert.alert("GAME OVER!", `Final Score: ${score}`);
    }
    return () => clearInterval(timer); // Cleanup (Stop timer if we leave screen)
  }, [gameActive, timeLeft]);

  // 2. The Mole Timer (Moves hamster every 800ms)
  useEffect(() => {
    let moleTimer;
    if (gameActive) {
      moleTimer = setInterval(() => {
        const randomHole = Math.floor(Math.random() * 9);
        setMolePosition(randomHole);
      }, 1200); // <--- Change this number to make it faster/harder!
    }
    return () => clearInterval(moleTimer);
  }, [gameActive]);

  // --- ACTIONS ---

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameActive(true);
  };

  const whack = (index) => {
    if (!gameActive) return; // Can't play if game is stopped

    if (index === molePosition) {
      setScore(score + 10);
      // Instant move (feedback)
      const randomHole = Math.floor(Math.random() * 9);
      setMolePosition(randomHole);
    } else {
      setScore(score - 5);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Whack-a-Hamster</Text>
      
      <View style={styles.statsRow}>
        <Text style={styles.statText}>Score: {score}</Text>
        <Text style={styles.statText}>Time: {timeLeft}s</Text>
      </View>

      <View style={styles.board}>
        {Array(9).fill(null).map((_, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.hole}
            activeOpacity={0.8}
            onPress={() => whack(index)}
          >
            {/* Show Hamster ONLY if game is active AND it's the right hole */}
            {gameActive && index === molePosition ? (
              <Text style={styles.mole}>🐹</Text>
            ) : null}
          </TouchableOpacity>
        ))}
      </View>

      {!gameActive && (
        <View style={styles.startContainer}>
          <Button title={timeLeft === 0 ? "Play Again" : "Start Game"} onPress={startGame} color="#f1c40f" />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ecf0f1',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 20,
  },
  statText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f1c40f',
  },
  board: {
    width: 320,
    height: 320,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 30,
  },
  hole: {
    width: '31%',      // Slightly less than 33% to create gaps
    height: '31%',
    margin: '1%',      // Gap between holes
    backgroundColor: '#34495e',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#2c3e50',
  },
  mole: {
    fontSize: 55,
  },
  startContainer: {
    width: '50%',
  }
});