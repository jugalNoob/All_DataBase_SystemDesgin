import CircuitBreaker from 'opossum';
import { Register } from '../../model/Student.js';

async function fetchStudents() {
  return await Register.find({});
}

const options = {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 10000
};

const studentBreaker = new CircuitBreaker(fetchStudents, options);

// Fallback
studentBreaker.fallback(() => {
  console.log("⚠ Circuit Open — returning fallback data");
  return [];
});

// Monitoring events
studentBreaker.on('open', () => console.log('🔴 Circuit OPEN'));
studentBreaker.on('halfOpen', () => console.log('🟡 Circuit HALF-OPEN'));
studentBreaker.on('close', () => console.log('🟢 Circuit CLOSED'));
studentBreaker.on('timeout', () => console.log('⏰ DB timeout'));

export default studentBreaker;
