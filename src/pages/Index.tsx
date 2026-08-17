import React, { useState } from "react";
import {
  Scissors,
  Clock,
  MapPin,
  Phone,
  Instagram,
  Sparkles,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Award,
  Coffee,
  Beer,
  Star,
  Users,
  MessageCircle,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  popular?: boolean;
  tag?: string;
}

const servicesList: ServiceItem[] = [
  {
    id: "corte-tradicional",
    name: "Corte Tradicional DFS",
    description: "Corte clássico ou moderno na tesoura e máquina, finalizado com navalha e lavagem com massagem capilar.",
    price: "R$ 60",
    duration: "40 min",
    popular: true,
    tag: "Mais pedido",
  },
  {
    id: "barba-terapia",
    name: "Barboterapia Clássica",
    description: "Ritual completo com toalha quente aromática, esfoliação facial, lâmina descartável e hidratação com óleos nobres.",
    price: "R$ 50",
    duration: "35 min",
    popular: true,
    tag: "Exclusivo",
  },
  {
    id: "combo-dfs",
    name: "Combo DFS (Cabelo + Barba)",
    description: "A experiência completa de transformação com direito a cerveja gelada artesanal ou café expresso cortesia.",
    price: "R$ 95",
    duration: "1h 15min",
    popular: true,
    tag: "Melhor Custo",
  },
  {
    id: "pigmentacao",
    name: "Pigmentação & Camuflagem",
    description: "Alinhamento e disfarce natural dos fios brancos ou preenchimento de falhas na barba.",
    price: "R$ 45",
    duration: "25 min",
  },
  {
    id: "acabamento-pezinho",
    name: "Pezinho & Alinhamento",
    description: "Manutenção do contorno do corte e limpeza da nuca e costeletas na lâmina.",
    price: "R$ 30",
    duration: "20 min",
  },
  {
    id: "dia-do-noivo",
    name: "Dia do Noivo & Confrades",
    description: "Pacote especial com atendimento VIP, barbearia completa, massagem, petiscos e brinde com amigos.",
    price: "Sob consulta",
    duration: "2h+",
    tag: "VIP",
  },
];

const testimonials = [
  {
    name: "Rodrigo Almeida",
    role: "Cliente fiel há 2 anos",
    rating: 5,
    comment: "Ambiente sensacional, atendimento de primeira e o melhor corte da cidade. O cuidado na toalha quente da barba não tem igual!",
  },
  {
    name: "Marcelo Souza",
    role: "Advogado",
    rating: 5,
    comment: "A DFS resgata a verdadeira tradição da barbearia. Você senta na cadeira, toma um bom café e sai pronto para qualquer compromisso importante.",
  },
  {
    name: "Gabriel Vasconcelos",
    role: "Empresário",
    rating: 5,
    comment: "Profissionais impecáveis no detalhe e pontualidade. Sempre saio 100% satisfeito com o alinhamento de barba.",
  },
];

const teamBarbers = [
  {
    name: "Diego Fernandes Silva",
    role: "Mestre Barbeiro & Fundador",
    exp: "12 anos de experiência",
    specialty: "Cortes clássicos & Navalha",
  },
  {
    name: "Lucas 'Navalha' Ribeiro",
    role: "Especialista em Fade & Design",
    exp: "7 anos de experiência",
    specialty: "Degradê e barboterapia",
  },
  {
    name: "Mateus Carvalho",
    role: "Visagista Masculino",
    exp: "6 anos de experiência",
    specialty: "Harmonização de barba e visagismo",
  },
];

export default function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("combo-dfs");
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [bookingBarber, setBookingBarber] = useState("qualquer");

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone) {
      toast.error("Por favor, preencha seu nome e telefone!");
      return;
    }

    const serviceObj = servicesList.find((s) => s.id === selectedService) || servicesList[2];
    const barberName =
      bookingBarber === "qualquer"
        ? "Primeiro Barbeiro Disponível"
        : teamBarbers.find((b) => b.name === bookingBarber)?.name || bookingBarber;

    // Gerar mensagem para WhatsApp
    const message = `💈 *Agendamento DFS - O Barbeiro Genuíno* 💈%0A%0A` +
      `👤 *Nome:* ${encodeURIComponent(bookingName)}%0A` +
      `📱 *WhatsApp:* ${encodeURIComponent(bookingPhone)}%0A` +
      `✂️ *Serviço:* ${encodeURIComponent(serviceObj.name)} (${serviceObj.price})%0A` +
      `📅 *Data:* ${bookingDate || "Hoje/A combinar"}%0A` +
      `⏰ *Horário:* ${bookingTime || "A combinar"}%0A` +
      `💈 *Barbeiro:* ${encodeURIComponent(barberName)}%0A%0A` +
      `Gostaria de confirmar a disponibilidade deste horário!`;

    const whatsappUrl = `https://wa.me/5511999999999?text=${message}`;

    toast.success("Redirecionando para o WhatsApp com seu agendamento!");
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setModalOpen(false);
    }, 1000);
  };

  const openBookingWithService = (serviceId: string) => {
    setSelectedService(serviceId);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#f5f0e8] selection:bg-[#c99738] selection:text-black">
      <Toaster position="top-center" richColors />

      {/* Top Banner de Avisos */}
      <div className="bg-[#8b1e1e] text-[#fdfaf5] text-xs font-semibold py-1.5 px-4 text-center tracking-wider flex items-center justify-center gap-2 border-b border-[#a82525]">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        <span>TRADIÇÃO & EXCELÊNCIA DESDE 2024 • ATENDIMENTO COM OU SEM HORA MARCADA</span>
        <Sparkles className="w-3.5 h-3.5 animate-pulse hidden sm:inline" />
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-[#121212]/95 backdrop-blur-md border-b border-[#282828]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#c99738] shadow-lg shadow-[#c99738]/20 group-hover:scale-105 transition-transform duration-300">
              <img
                src="/dfs-barbearia.jpg"
                alt="DFS Barbearia Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-vintage text-xl font-bold tracking-wider text-[#d4a34b] block leading-none">
                DFS
              </span>
              <span className="text-[11px] tracking-[0.2em] text-[#a09a90] uppercase font-medium">
                O Barbeiro Genuíno
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#inicio" className="text-[#f5f0e8] hover:text-[#d4a34b] transition-colors">
              Início
            </a>
            <a href="#sobre" className="text-[#a09a90] hover:text-[#d4a34b] transition-colors">
              A Barbearia
            </a>
            <a href="#servicos" className="text-[#a09a90] hover:text-[#d4a34b] transition-colors">
              Serviços & Preços
            </a>
            <a href="#barbeiros" className="text-[#a09a90] hover:text-[#d4a34b] transition-colors">
              Barbeiros
            </a>
            <a href="#depoimentos" className="text-[#a09a90] hover:text-[#d4a34b] transition-colors">
              Avaliações
            </a>
            <a href="#contato" className="text-[#a09a90] hover:text-[#d4a34b] transition-colors">
              Localização
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button
              onClick={() => setModalOpen(true)}
              className="bg-[#c99738] hover:bg-[#b0822c] text-black font-bold uppercase tracking-wider text-xs px-6 py-5 rounded-md shadow-lg shadow-[#c99738]/20 transition-all duration-300 hover:scale-[1.02]"
            >
              Agendar Horário
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#f5f0e8] p-2 focus:outline-none"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#161616] border-b border-[#282828] px-4 pt-2 pb-6 space-y-3">
            <a
              href="#inicio"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#f5f0e8] hover:text-[#d4a34b]"
            >
              Início
            </a>
            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#a09a90] hover:text-[#d4a34b]"
            >
              A Barbearia
            </a>
            <a
              href="#servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#a09a90] hover:text-[#d4a34b]"
            >
              Serviços & Preços
            </a>
            <a
              href="#barbeiros"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#a09a90] hover:text-[#d4a34b]"
            >
              Barbeiros
            </a>
            <a
              href="#depoimentos"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#a09a90] hover:text-[#d4a34b]"
            >
              Avaliações
            </a>
            <a
              href="#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#a09a90] hover:text-[#d4a34b]"
            >
              Localização
            </a>
            <div className="pt-2">
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setModalOpen(true);
                }}
                className="w-full bg-[#c99738] hover:bg-[#b0822c] text-black font-bold uppercase tracking-wider text-xs py-5"
              >
                Agendar Horário
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section com a Imagem Fornecida */}
      <section id="inicio" className="relative overflow-hidden py-16 lg:py-24 border-b border-[#222222]">
        {/* Background Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c99738]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-[#8b1e1e]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Texto do Hero */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#221c13] border border-[#c99738]/40 text-[#d4a34b] text-xs font-semibold tracking-wider uppercase">
                <Scissors className="w-3.5 h-3.5" />
                <span>Tradição & Estilo Masculino</span>
              </div>

              <h1 className="font-vintage text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                O Cuidado Clássico que seu <span className="text-[#d4a34b] italic">Estilo</span> Merece
              </h1>

              <p className="text-[#b5ae9f] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                Na <strong>DFS Barbearia</strong>, aliamos a técnica centenária da navalha e toalha quente com as tendências mais modernas de cortes e visagismo. Um espaço autêntico feito para cavalheiros.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Button
                  size="lg"
                  onClick={() => setModalOpen(true)}
                  className="w-full sm:w-auto bg-[#c99738] hover:bg-[#b0822c] text-black font-bold uppercase tracking-wider text-sm px-8 py-6 rounded-md shadow-xl shadow-[#c99738]/25 transition-all hover:scale-105"
                >
                  <Calendar className="w-4 h-4 mr-2" /> Agendar Atendimento
                </Button>

                <a
                  href="#servicos"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-[#3a3a3a] hover:border-[#c99738] text-sm font-semibold text-[#f5f0e8] hover:text-[#d4a34b] transition-all bg-[#181818]/60"
                >
                  Ver Cardápio de Serviços
                </a>
              </div>

              {/* Destaques rápidos */}
              <div className="pt-6 border-t border-[#222222] grid grid-cols-3 gap-4 text-center lg:text-left">
                <div>
                  <span className="font-vintage text-2xl lg:text-3xl font-bold text-[#d4a34b] block">100%</span>
                  <span className="text-xs text-[#8e887e] uppercase tracking-wider">Navalha Genuína</span>
                </div>
                <div>
                  <span className="font-vintage text-2xl lg:text-3xl font-bold text-[#d4a34b] block">4.9 ★</span>
                  <span className="text-xs text-[#8e887e] uppercase tracking-wider">+1.200 Clientes</span>
                </div>
                <div>
                  <span className="font-vintage text-2xl lg:text-3xl font-bold text-[#d4a34b] block">FREE</span>
                  <span className="text-xs text-[#8e887e] uppercase tracking-wider">Café & Cerveja</span>
                </div>
              </div>
            </div>

            {/* Imagem Principal em Destaque */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative group max-w-md lg:max-w-none w-full">
                {/* Efeito Moldura Vintage */}
                <div className="absolute -inset-1 bg-gradient-to-r from-[#c99738] via-[#8b1e1e] to-[#c99738] rounded-2xl blur-md opacity-40 group-hover:opacity-75 transition duration-500" />
                
                <div className="relative rounded-2xl overflow-hidden border-2 border-[#c99738]/60 bg-[#121212] shadow-2xl">
                  <img
                    src="/dfs-barbearia.jpg"
                    alt="DFS O Barbeiro Genuíno Emblema"
                    className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 text-center">
                    <Badge className="bg-[#8b1e1e] text-white border-0 uppercase tracking-widest text-[11px] mb-2">
                      Desde 2024
                    </Badge>
                    <p className="text-white font-vintage text-lg font-semibold tracking-wide">
                      DFS - O Barbeiro Genuíno
                    </p>
                    <p className="text-xs text-[#c99738] uppercase tracking-widest">
                      Tradição & Estilo | Cortes & Barboterapia
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Seção Sobre / Experiência */}
      <section id="sobre" className="py-20 bg-[#111111] border-b border-[#222222] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#c99738] text-xs font-bold uppercase tracking-[0.25em] block mb-2">
              A Verdadeira Arte
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl font-bold text-white mb-4">
              Mais que um Corte, Uma Experiência
            </h2>
            <p className="text-[#a09a90] text-sm sm:text-base leading-relaxed">
              Aqui na DFS não temos pressa: cada cliente recebe atenção minuciosa aos detalhes, produtos de altíssima qualidade e um ambiente pensado para o seu conforto e relaxamento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#181818] p-6 rounded-xl border border-[#2b2b2b] hover:border-[#c99738]/50 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-[#221c13] text-[#d4a34b] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="font-vintage text-lg font-bold text-white mb-2">Mestres Barbeiros</h3>
              <p className="text-sm text-[#948e83] leading-relaxed">
                Profissionais experientes e em constante atualização com técnicas internacionais de corte e barba.
              </p>
            </div>

            <div className="bg-[#181818] p-6 rounded-xl border border-[#2b2b2b] hover:border-[#c99738]/50 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-[#221c13] text-[#d4a34b] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-vintage text-lg font-bold text-white mb-2">Toalha Quente & Óleos</h3>
              <p className="text-sm text-[#948e83] leading-relaxed">
                Barboterapia com toalhas aromatizadas em temperatura ideal para abrir os poros e evitar irritações.
              </p>
            </div>

            <div className="bg-[#181818] p-6 rounded-xl border border-[#2b2b2b] hover:border-[#c99738]/50 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-[#221c13] text-[#d4a34b] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Beer className="w-6 h-6" />
              </div>
              <h3 className="font-vintage text-lg font-bold text-white mb-2">Lounge & Bar</h3>
              <p className="text-sm text-[#948e83] leading-relaxed">
                Cerveja gelada, café expresso, sinuca e boa música enquanto você aguarda o seu horário com total conforto.
              </p>
            </div>

            <div className="bg-[#181818] p-6 rounded-xl border border-[#2b2b2b] hover:border-[#c99738]/50 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-[#221c13] text-[#d4a34b] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-vintage text-lg font-bold text-white mb-2">Biossegurança Total</h3>
              <p className="text-sm text-[#948e83] leading-relaxed">
                Lâminas estéreis 100% descartáveis e higienização rigorosa de todos os instrumentos a cada cliente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Serviços & Preços */}
      <section id="servicos" className="py-20 bg-[#0c0c0c] border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <span className="text-[#c99738] text-xs font-bold uppercase tracking-[0.25em] block mb-2">
                Cardápio de Cuidados
              </span>
              <h2 className="font-vintage text-3xl sm:text-4xl font-bold text-white">
                Nossos Serviços & Valores
              </h2>
            </div>
            <p className="text-[#8e887e] text-sm mt-3 md:mt-0 max-w-md">
              Preços justos e transparentes para manter seu visual impecável com máxima frequência.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service) => (
              <div
                key={service.id}
                className={`relative bg-[#151515] p-7 rounded-xl border transition-all flex flex-col justify-between hover:translate-y-[-4px] ${
                  service.popular
                    ? "border-[#c99738]/70 shadow-lg shadow-[#c99738]/5 bg-gradient-to-b from-[#181818] to-[#131313]"
                    : "border-[#262626] hover:border-[#444]"
                }`}
              >
                {service.tag && (
                  <div className="absolute -top-3 right-6">
                    <Badge className="bg-[#8b1e1e] hover:bg-[#8b1e1e] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                      {service.tag}
                    </Badge>
                  </div>
                )}

                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-vintage text-lg font-bold text-white group-hover:text-[#d4a34b]">
                      {service.name}
                    </h3>
                    <span className="font-vintage text-xl font-black text-[#d4a34b] whitespace-nowrap">
                      {service.price}
                    </span>
                  </div>

                  <p className="text-sm text-[#9e978c] mb-6 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#242424] flex items-center justify-between">
                  <span className="inline-flex items-center text-xs text-[#807a71] font-medium">
                    <Clock className="w-3.5 h-3.5 mr-1 text-[#d4a34b]" />
                    {service.duration}
                  </span>

                  <Button
                    onClick={() => openBookingWithService(service.id)}
                    size="sm"
                    variant="outline"
                    className="border-[#c99738]/60 text-[#d4a34b] hover:bg-[#c99738] hover:text-black font-semibold text-xs transition-colors"
                  >
                    Agendar <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-xl bg-[#161616] border border-[#2e2e2e] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#c99738]/10 text-[#d4a34b] rounded-full hidden sm:block">
                <Coffee className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-vintage font-bold text-white">Deseja um pacote corporativo ou para eventos?</h4>
                <p className="text-xs text-[#999] mt-0.5">Atendemos grupos de padrinhos, casamentos e aniversários com exclusividade.</p>
              </div>
            </div>
            <Button
              onClick={() => setModalOpen(true)}
              className="bg-[#c99738] hover:bg-[#b0822c] text-black font-bold uppercase text-xs tracking-wider whitespace-nowrap"
            >
              Falar com Gerente
            </Button>
          </div>
        </div>
      </section>

      {/* Seção da Equipe de Barbeiros */}
      <section id="barbeiros" className="py-20 bg-[#111111] border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#c99738] text-xs font-bold uppercase tracking-[0.25em] block mb-2">
              Os Especialistas
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl font-bold text-white mb-4">
              Nossa Equipe de Barbeiros
            </h2>
            <p className="text-[#999] text-sm">
              Profissionais apaixonados pela alfaiataria capilar e pelo atendimento impecável.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamBarbers.map((barber, index) => (
              <div
                key={index}
                className="bg-[#171717] rounded-xl overflow-hidden border border-[#2a2a2a] group hover:border-[#c99738]/60 transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-[#241e15] to-[#121212] flex items-center justify-center relative p-6">
                  <div className="w-24 h-24 rounded-full border-2 border-[#c99738] overflow-hidden shadow-xl bg-black flex items-center justify-center">
                    <Users className="w-12 h-12 text-[#c99738]/60 group-hover:text-[#c99738] transition-colors" />
                  </div>
                  <Badge className="absolute bottom-3 right-3 bg-black/70 border border-[#c99738]/40 text-[#d4a34b] text-[10px]">
                    {barber.exp}
                  </Badge>
                </div>
                <div className="p-6">
                  <h3 className="font-vintage text-xl font-bold text-white mb-1">{barber.name}</h3>
                  <p className="text-xs text-[#c99738] font-semibold uppercase tracking-wider mb-3">
                    {barber.role}
                  </p>
                  <p className="text-xs text-[#8f887c] leading-relaxed mb-5">
                    <strong>Especialidade:</strong> {barber.specialty}
                  </p>
                  <Button
                    onClick={() => {
                      setBookingBarber(barber.name);
                      setModalOpen(true);
                    }}
                    variant="outline"
                    className="w-full border-[#333] hover:border-[#c99738] text-xs font-bold text-white hover:text-[#d4a34b] uppercase"
                  >
                    Agendar com {barber.name.split(" ")[0]}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos dos Clientes */}
      <section id="depoimentos" className="py-20 bg-[#0c0c0c] border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#c99738] text-xs font-bold uppercase tracking-[0.25em] block mb-2">
              Opinião dos Clientes
            </span>
            <h2 className="font-vintage text-3xl sm:text-4xl font-bold text-white mb-4">
              Quem Conhece a DFS Recomenda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test, index) => (
              <div
                key={index}
                className="bg-[#151515] p-7 rounded-xl border border-[#262626] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4 text-[#d4a34b]">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#b5ae9f] italic mb-6 leading-relaxed">
                    "{test.comment}"
                  </p>
                </div>
                <div className="pt-4 border-t border-[#242424]">
                  <p className="font-vintage font-bold text-white text-sm">{test.name}</p>
                  <p className="text-xs text-[#7a7469]">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Localização & Contato */}
      <section id="contato" className="py-20 bg-[#121212] border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-[#c99738] text-xs font-bold uppercase tracking-[0.25em] block">
                Onde nos Encontrar
              </span>
              <h2 className="font-vintage text-3xl sm:text-4xl font-bold text-white">
                Visite a Barbearia DFS
              </h2>
              <p className="text-[#9e978c] text-sm leading-relaxed">
                Estamos localizados em ponto nobre e de fácil acesso, com estacionamento conveniado e total conforto para você relaxar.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#1e1e1e] border border-[#333] text-[#d4a34b] rounded-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Endereço</h4>
                    <p className="text-xs text-[#8e887e]">Av. Principal dos Cavaleiros, 1500 - Centro / Salão 04</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#1e1e1e] border border-[#333] text-[#d4a34b] rounded-lg">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">Horário de Funcionamento</h4>
                    <p className="text-xs text-[#8e887e]">Segunda a Sábado: 09:00 às 20:30</p>
                    <p className="text-xs text-[#8e887e]">Domingos & Feriados: 09:00 às 14:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#1e1e1e] border border-[#333] text-[#d4a34b] rounded-lg">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">WhatsApp & Telefone</h4>
                    <p className="text-xs text-[#8e887e]">(11) 99999-9999 • (11) 3333-3333</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <Button
                  onClick={() => setModalOpen(true)}
                  className="bg-[#c99738] hover:bg-[#b0822c] text-black font-bold uppercase tracking-wider text-xs px-6 py-5"
                >
                  <MessageCircle className="w-4 h-4 mr-2" /> Falar no WhatsApp
                </Button>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-md border border-[#333] text-[#f5f0e8] hover:text-[#d4a34b] hover:border-[#c99738] transition-colors text-xs font-semibold"
                >
                  <Instagram className="w-4 h-4 mr-2" /> Seguir Instagram
                </a>
              </div>
            </div>

            {/* Banner de Imagem / CTA Visual */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#2b2b2b] bg-[#1a1a1a] p-8 text-center flex flex-col items-center justify-center min-h-[380px]">
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#c99738] shadow-2xl mb-6">
                <img
                  src="/dfs-barbearia.jpg"
                  alt="DFS Barbearia Emblema"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-vintage text-2xl font-bold text-white mb-2">
                DFS - O Barbeiro Genuíno
              </h3>
              <p className="text-xs text-[#c99738] uppercase tracking-[0.2em] font-semibold mb-4">
                Tradição & Estilo | Barbearia & Cortes de Cabelo
              </p>
              <p className="text-xs text-[#8f887c] max-w-sm mb-6 leading-relaxed">
                Venha viver a experiência do verdadeiro cuidado masculino. Cadeira confortável, toalha quente e atendimento de alto padrão.
              </p>
              <Button
                onClick={() => setModalOpen(true)}
                className="bg-[#8b1e1e] hover:bg-[#a82525] text-white font-bold uppercase tracking-wider text-xs px-8 py-5 shadow-lg"
              >
                Garantir Meu Horário
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#090909] text-[#7a7469] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/dfs-barbearia.jpg"
              alt="DFS Barbearia"
              className="w-8 h-8 rounded-full border border-[#c99738]"
            />
            <span className="font-vintage text-white font-bold tracking-wider">
              DFS - O Barbeiro Genuíno
            </span>
          </div>

          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} DFS Barbearia. Todos os direitos reservados. Tradição & Estilo.
          </p>

          <div className="flex items-center gap-4 text-[#c99738]">
            <a href="#inicio" className="hover:underline">Início</a>
            <span>•</span>
            <a href="#servicos" className="hover:underline">Serviços</a>
            <span>•</span>
            <a href="#contato" className="hover:underline">Contato</a>
          </div>
        </div>
      </footer>

      {/* Modal de Agendamento Rápido via WhatsApp */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="bg-[#141414] border border-[#2b2b2b] text-[#f5f0e8] sm:max-w-[480px]">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#c99738]">
                <img src="/dfs-barbearia.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <DialogTitle className="font-vintage text-xl font-bold text-white">
                  Agendar na Barbearia DFS
                </DialogTitle>
                <DialogDescription className="text-xs text-[#9e978c]">
                  Escolha o serviço e horário desejado.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <form onSubmit={handleBookingSubmit} className="space-y-4 pt-2">
            <div>
              <Label className="text-xs font-semibold text-[#b5ae9f]">Seu Nome Completo</Label>
              <Input
                placeholder="Ex: Carlos Silva"
                value={bookingName}
                onChange={(e) => setBookingName(e.target.value)}
                required
                className="bg-[#1e1e1e] border-[#333] text-white mt-1 placeholder:text-[#555] focus-visible:ring-[#c99738]"
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-[#b5ae9f]">WhatsApp / Telefone</Label>
              <Input
                placeholder="(11) 99999-9999"
                value={bookingPhone}
                onChange={(e) => setBookingPhone(e.target.value)}
                required
                className="bg-[#1e1e1e] border-[#333] text-white mt-1 placeholder:text-[#555] focus-visible:ring-[#c99738]"
              />
            </div>

            <div>
              <Label className="text-xs font-semibold text-[#b5ae9f]">Serviço Escolhido</Label>
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger className="bg-[#1e1e1e] border-[#333] text-white mt-1">
                  <SelectValue placeholder="Selecione o serviço" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e1e1e] border-[#333] text-white">
                  {servicesList.map((s) => (
                    <SelectItem key={s.id} value={s.id} className="hover:bg-[#282828] focus:bg-[#282828]">
                      {s.name} - <span className="text-[#d4a34b] font-bold">{s.price}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-semibold text-[#b5ae9f]">Data de Preferência</Label>
                <Input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="bg-[#1e1e1e] border-[#333] text-white mt-1 focus-visible:ring-[#c99738]"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-[#b5ae9f]">Horário</Label>
                <Input
                  type="time"
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="bg-[#1e1e1e] border-[#333] text-white mt-1 focus-visible:ring-[#c99738]"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold text-[#b5ae9f]">Barbeiro Preferido</Label>
              <Select value={bookingBarber} onValueChange={setBookingBarber}>
                <SelectTrigger className="bg-[#1e1e1e] border-[#333] text-white mt-1">
                  <SelectValue placeholder="Escolha o barbeiro" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e1e1e] border-[#333] text-white">
                  <SelectItem value="qualquer" className="hover:bg-[#282828]">Qualquer Barbeiro Disponível</SelectItem>
                  {teamBarbers.map((b) => (
                    <SelectItem key={b.name} value={b.name} className="hover:bg-[#282828]">
                      {b.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                className="w-full bg-[#c99738] hover:bg-[#b0822c] text-black font-bold uppercase tracking-wider text-xs py-5 shadow-lg"
              >
                Confirmar e Enviar via WhatsApp
              </Button>
              <p className="text-[10px] text-center text-[#777] mt-2">
                Ao clicar, você será direcionado ao WhatsApp da barbearia para confirmação imediata.
              </p>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
