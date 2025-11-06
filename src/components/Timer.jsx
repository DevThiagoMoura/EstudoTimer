import React, { useState, useEffect } from "react";
import "./../styles.css";

export default function Timer() {
  const [tempoInicialMinutos, setTempoInicialMinutos] = useState(25);
  const [segundosRestantes, setSegundosRestantes] = useState(tempoInicialMinutos * 60);
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoTotalEstudado, setTempoTotalEstudado] = useState(0);
  const [mensagemFinal, setMensagemFinal] = useState("");

  useEffect(() => {
    setSegundosRestantes(tempoInicialMinutos * 60);
  }, [tempoInicialMinutos]);

  // useEffect otimizado com animação ao fim
  useEffect(() => {
  if (!ativo) return;

  let finalizou = false; // flag para impedir duplicação

  const intervalo = setInterval(() => {
    setSegundosRestantes((prev) => {
      if (prev <= 1 && !finalizou) {
        finalizou = true; // trava aqui

        clearInterval(intervalo);
        setAtivo(false);

        setSessoesCompletas((prevSessao) => prevSessao + 1);
        setTempoTotalEstudado((prevTotal) => prevTotal + tempoInicialMinutos);

        setMensagemFinal("🎉 Sessão concluída! Faça uma pausa e volte com foco.");
        setTimeout(() => setMensagemFinal(""), 5000);
        return 0;
      }

      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(intervalo);
}, [ativo, tempoInicialMinutos]);


  const iniciar = () => setAtivo(true);
  const pausar = () => setAtivo(false);
  const resetar = () => {
    setAtivo(false);
    setSegundosRestantes(tempoInicialMinutos * 60);
    setMensagemFinal("");
  };

  const minutos = Math.floor(segundosRestantes / 60);
  const segundos = segundosRestantes % 60;

  return (
    <div className="timer-container">
      <div className="config-section">
        <label>Tempo da sessão (min):</label>
        <input
          type="number"
          value={tempoInicialMinutos}
          onChange={(e) => setTempoInicialMinutos(Number(e.target.value))}
          min="1"
        />
      </div>

      <h1>⏱️ Temporizador de Estudo</h1>

      <div
        className={`display ${segundosRestantes < 60 ? "alerta" : ""}`}
      >
        {String(minutos).padStart(2, "0")}:{String(segundos).padStart(2, "0")}
      </div>

      {mensagemFinal && (
        <div className="mensagem-final">
          {mensagemFinal}
        </div>
      )}

      <div className="buttons">
        <button onClick={iniciar} className="start">Iniciar</button>
        <button onClick={pausar} className="pause">Pausar</button>
        <button onClick={resetar} className="reset">Resetar</button>
      </div>

      <div className="stats">
        <p>📚 Sessões completas: <strong>{sessoesCompletas}</strong></p>
        <p>🕓 Tempo total estudado: <strong>{tempoTotalEstudado}</strong> minutos</p>
      </div>
    </div>
  );
}
