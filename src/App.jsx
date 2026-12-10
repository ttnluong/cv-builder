import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

export default function App() {
  const [personal, setPersonal] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  return (
    <main>
      <PersonalDetails data={personal} onChange={setPersonal} />
      <CVPreview personal={personal} />
    </main>
  );
}