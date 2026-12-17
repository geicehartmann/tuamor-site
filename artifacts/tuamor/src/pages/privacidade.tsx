import { LegalPage, CONTACT } from "@/components/legal-page";

export default function Privacidade() {
  return (
    <LegalPage title="Política de Privacidade" description="Como o TuAmor cuida dos seus dados na lista de espera, conforme a LGPD." updated="17 de dezembro de 2026">
      <section>
        <p>Esta página explica, em palavras simples, quais dados o TuAmor recebe quando você entra na lista de espera e o que fazemos com eles. Seguimos a Lei Geral de Proteção de Dados (LGPD).</p>
      </section>
      <section>
        <h2>Quais dados coletamos</h2>
        <p>Ao entrar na lista de espera, você nos envia:</p>
        <ul>
          <li>seu nome;</li>
          <li>seu e-mail;</li>
          <li>seu WhatsApp, só se você quiser informar (é opcional);</li>
          <li>o tempo de relação e se você pagaria pelo Premium, só se você responder (também é opcional);</li>
          <li>o código de quem te indicou, quando você entra por um link de indicação.</li>
        </ul>
        <p>Cada pessoa da lista também recebe um código próprio, para ter o seu link de indicação.</p>
      </section>
      <section>
        <h2>Para que usamos</h2>
        <ul>
          <li>Avisar você sobre o lançamento do TuAmor.</li>
          <li>Contar as indicações feitas pelo seu link.</li>
          <li>Liberar o mês de Premium grátis a que você tiver direito.</li>
          <li>Entender, em números gerais, o interesse pelo TuAmor.</li>
        </ul>
      </section>
      <section>
        <h2>Com quem compartilhamos</h2>
        <p>Não vendemos seus dados e não os repassamos para marketing de terceiros. O acesso à lista é restrito à equipe do TuAmor e protegido por senha.</p>
        <p>A página pública da sua Vizinhança mostra só o seu primeiro nome e a contagem de indicações. Nunca mostra e-mail, WhatsApp nem o nome de quem você indicou.</p>
      </section>
      <section>
        <h2>E as respostas do Raio-X?</h2>
        <p>As respostas do Raio-X ficam só no seu navegador, enquanto você faz o teste. Nós não as enviamos nem as guardamos em nossos servidores. Se você entrar na lista de espera depois do Raio-X, enviamos apenas os dados do formulário descritos acima, sem as respostas do teste.</p>
        <p>Se você gerar a imagem do resultado para compartilhar, ela é criada no seu próprio aparelho.</p>
      </section>
      <section>
        <h2>Cookies e armazenamento do navegador</h2>
        <p>Não usamos cookies de publicidade. Guardamos temporariamente no seu navegador, enquanto a aba está aberta, o código de indicação do link que você abriu, para que ele não se perca enquanto você navega pelo site.</p>
      </section>
      <section>
        <h2>Por quanto tempo guardamos</h2>
        <p>Guardamos seus dados enquanto você estiver na lista de espera e enquanto forem necessários para o lançamento e para as indicações. Você pode pedir a exclusão a qualquer momento.</p>
      </section>
      <section>
        <h2>Seus direitos</h2>
        <p>Pela LGPD, você pode pedir:</p>
        <ul>
          <li>acesso aos dados que temos sobre você;</li>
          <li>correção de dados errados ou desatualizados;</li>
          <li>exclusão dos seus dados;</li>
          <li>saber com quem compartilhamos seus dados (hoje, com ninguém para fins de marketing).</li>
        </ul>
        <p>Para fazer qualquer pedido, escreva para <strong data-testid="text-contact">{CONTACT}</strong>, usando o mesmo e-mail com que você entrou na lista. Respondemos em até 15 dias.</p>
      </section>
      <section>
        <h2>Mudanças nesta política</h2>
        <p>Se algo mudar, atualizamos esta página e a data no topo.</p>
      </section>
    </LegalPage>
  );
}
