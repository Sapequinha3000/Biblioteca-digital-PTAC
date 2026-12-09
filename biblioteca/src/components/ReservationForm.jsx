import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { emit } from "@/lib/eventBus";

export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [ok, setOk] = useState("");

  function handleChange(e) {
    setEmail(e.target.value);
    setErro("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const valor = email.trim();
    const arroba = valor.indexOf("@");
    const ponto = valor.indexOf(".", arroba + 1);
    const valido = arroba > 0 && ponto > arroba + 1 && ponto < valor.length - 1;

    if (!valido) {
      setErro("Digite seu e-mail para continuar.");
      setOk("");
      return;
    }

    setErro("");
    setOk(`Reserva registrada para ${valor}!`);
    setEmail("");
    emit(`Reserva enviada para ${valor}`);
  }

  return (
    <Card id="reserva" className="gap-3 p-4">
      <h3 className="font-semibold">Reservar por e-mail</h3>
      <form onSubmit={handleSubmit} noValidate className="space-y-2">
        <Input
          type="email"
          placeholder="voce@exemplo.com"
          aria-label="Seu e-mail"
          value={email}
          onChange={handleChange}
          className="focus:ring-2 focus:ring-emerald-500"
        />
        {erro && <p className="text-sm text-red-600">{erro}</p>}
        {ok && <p className="text-sm text-emerald-600">{ok}</p>}
        <Button type="submit" className="w-full">
          Reservar
        </Button>
      </form>
    </Card>
  );
}