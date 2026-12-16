/**
 * Página inicial pública da Calculadora Tributária NAF.
 * Apresenta a ferramenta, dúvidas frequentes e chamadas para
 * cadastro/login.
 */
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ListaFaq from "../components/ListaFaq";
import DesafioTributario from "../components/DesafioTributario";
import { resumoFaq } from "../data/faq";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-screen bg-naf-page">
      <Navbar />

      <main className="grow">
        <section className="relative overflow-hidden w-full py-24 px-6 text-center bg-linear-to-br from-[#082f49] via-[#0a3d6e] to-[#0284c7] text-white">
          <div aria-hidden className="absolute -top-32 -right-24 size-96 rounded-full bg-sky-300/25 blur-3xl" /><div aria-hidden className="absolute -bottom-40 -left-24 size-96 rounded-full bg-blue-400/25 blur-3xl" /><div className="relative max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Pare de perder dinheiro para o Leão. <br />
              <span className="text-sky-300">Simule seus impostos em segundos.</span>
            </h1>
            <p className="text-lg md:text-xl text-sky-100 mb-10 max-w-2xl mx-auto font-medium">
              Nossa calculadora inteligente ajuda profissionais autônomos a compararem os encargos entre Pessoa Física e Pessoa Jurídica para tomar a melhor decisão financeira.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => navigate("/login")}
                className="bg-naf-red text-white text-lg font-bold px-8 py-4 rounded-xl hover:bg-[#a62b18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-naf-ink transition shadow-lg hover:scale-105 cursor-pointer"
              >
                Acessar Calculadora
              </button>
              <button 
                onClick={() => document.getElementById('faq-section').scrollIntoView({ behavior: 'smooth' })}
                className="bg-transparent border-2 border-naf-copy text-naf-ink text-lg font-bold px-8 py-4 rounded-xl hover:bg-naf-tint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-naf-ink transition cursor-pointer"
              >
                Como funciona?
              </button>
            </div>
          </div>
        </section>

        <DesafioTributario />

        {/* FAQ */}
        <section id="faq-section" className="w-full py-20 px-6 bg-naf-page">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-naf-ink mb-2">Dúvidas Frequentes (FAQ)</h2>
            <p className="text-center text-sky-100 mb-10 font-medium">Entenda como a nossa ferramenta pode ajudar na sua rotina</p>

            <ListaFaq perguntas={resumoFaq} />
            <div className="mt-8 text-center">
              <Link to="/faq" className="inline-block rounded-xl bg-naf-action px-6 py-3 font-bold text-white hover:bg-naf-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naf-accent">
                Ver todas as perguntas
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
