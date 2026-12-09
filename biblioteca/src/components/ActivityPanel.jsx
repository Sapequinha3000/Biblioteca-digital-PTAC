import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { subscribe } from "@/lib/eventBus";

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const cancelar = subscribe((texto) => {
      const nova = { id: crypto.randomUUID(), texto };
      setAtividades((antes) => [nova, ...antes].slice(0, 5));
    });
    return cancelar;
  }, []);

  return (
    <Card className="gap-3 p-4">
      <h3 className="font-semibold">Atividade recente</h3>
      {atividades.length === 0 && <p className="text-sm">Nenhuma atividade ainda.</p>}
      <ul className="space-y-1 text-sm">
        {atividades.map((a) => (
          <li key={a.id}>{a.texto}</li>
        ))}
      </ul>
    </Card>
  );
}