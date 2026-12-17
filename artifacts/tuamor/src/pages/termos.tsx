import { LegalPage, CONTACT } from "@/components/legal-page";

export default function Termos() {
  return (
    <LegalPage title="Termos de Uso" description="As regras de uso do TuAmor, da lista de espera, do Premium e das indicações." updated="17 de dezembro de 2026">
      <section>
        <h2>O que é o TuAmor</h2>
        <p>O TuAmor é um app que propõe um gesto simples por dia para você cuidar da sua relação. Ele ainda não foi lançado. Hoje, este site é o lugar para conhecer a ideia e entrar na lista de espera.</p>
      </section>
      <section>
        <h2>Lista de espera</h2>
        <p>Entrar na lista de espera é grátis e não é uma compra. Não pedimos cartão de crédito e você não assume nenhuma obrigação. Usaremos seu e-mail para avisar do lançamento.</p>
      </section>
      <section>
        <h2>Plano Gratuito e Premium</h2>
        <p>O TuAmor terá um plano Gratuito e o plano Premium. Os valores previstos são:</p>
        <ul>
          <li>R$ 9,90 por mês; ou</li>
          <li>R$ 99,00 por ano (equivale a R$ 8,25 por mês).</li>
        </ul>
        <p>Nos dois casos, os primeiros 7 dias são grátis. Depois dos 7 dias, a cobrança é feita no cartão de crédito.</p>
      </section>
      <section>
        <h2>Cancelamento</h2>
        <p>Você pode cancelar o Premium a qualquer momento, direto no app. Se cancelar durante os 7 dias grátis, não paga nada. Depois de cancelar, você continua no plano Gratuito.</p>
      </section>
      <section>
        <h2>Programa de indicação (Vizinhança)</h2>
        <ul>
          <li>Cada pessoa da lista recebe um link próprio para chamar amigos.</li>
          <li>A cada 3 amigos que fizerem o primeiro gesto, você ganha 1 mês de Premium grátis, até 3 meses por pessoa.</li>
          <li>Quem entra pelo link de um amigo ganha 14 dias de Premium grátis no lançamento, em vez de 7.</li>
          <li>Cada e-mail conta uma vez só, e não vale indicar a si mesmo.</li>
          <li>Podemos recusar indicações feitas de forma abusiva ou com dados falsos.</li>
        </ul>
      </section>
      <section>
        <h2>Uso pessoal</h2>
        <p>O TuAmor é para uso pessoal. Você é responsável pelas informações que fornece e por manter seus dados corretos. Não use o site ou o app para prejudicar outras pessoas nem para enviar mensagens indesejadas.</p>
      </section>
      <section>
        <h2>Os gestos são sugestões</h2>
        <p>Os gestos e o Raio-X são sugestões para o cuidado do dia a dia. Não são aconselhamento profissional e não substituem terapia, acompanhamento psicológico ou jurídico. Em situação de violência, ligue 180, gratuito e sigiloso.</p>
      </section>
      <section>
        <h2>Seus dados</h2>
        <p>Veja como cuidamos dos seus dados na <a href={`${import.meta.env.BASE_URL}privacidade`} className="font-semibold text-[#a34c34] underline underline-offset-2">Política de Privacidade</a>.</p>
      </section>
      <section>
        <h2>Mudanças e contato</h2>
        <p>Podemos atualizar estes termos antes e depois do lançamento. Quando isso acontecer, mudamos a data no topo desta página. Dúvidas: <strong data-testid="text-contact">{CONTACT}</strong>.</p>
      </section>
    </LegalPage>
  );
}
