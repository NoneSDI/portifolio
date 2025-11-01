import React, { useEffect, useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { useTheme } from "@/contexts/ThemeContext";
import { 
  Github, Linkedin, Mail, ExternalLink, ArrowRight, Code2, Zap, Palette,
  Database, Server, Smartphone, Globe, Cpu, Moon, Sun
} from "lucide-react";

// Pixel Car Game Component
function PixelCarGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [carX, setCarX] = useState(150);
  const [obstacles, setObstacles] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const gameStateRef = React.useRef({ carX: 150, score: 0, gameRunning: false, obstacleId: 0 });

  const startGame = () => {
    setGameStarted(true);
    setGameOver(false);
    setScore(0);
    setCarX(150);
    setObstacles([]);
    gameStateRef.current = { carX: 150, score: 0, gameRunning: true, obstacleId: 0 };
  };

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    gameStateRef.current.gameRunning = true;
    let currentObstacles = [...obstacles];
    let frameCount = 0;

    const gameLoop = () => {
      frameCount++;

      // Clear canvas
      ctx.fillStyle = "#1a1a1a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw road
      ctx.fillStyle = "#333333";
      ctx.fillRect(50, 0, 300, canvas.height);

      // Draw road lines
      ctx.strokeStyle = "#666666";
      ctx.lineWidth = 2;
      for (let i = 0; i < canvas.height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(200, i);
        ctx.lineTo(200, i + 20);
        ctx.stroke();
      }

      // Draw car (pixel style)
      ctx.fillStyle = "#0066FF";
      ctx.fillRect(gameStateRef.current.carX, canvas.height - 60, 40, 50);
      ctx.fillStyle = "#00CCFF";
      ctx.fillRect(gameStateRef.current.carX + 5, canvas.height - 55, 30, 15);

      // Add obstacle
      if (frameCount % 60 === 0) {
        const laneX = [80, 150, 220][Math.floor(Math.random() * 3)];
        currentObstacles.push({
          x: laneX,
          y: -40,
          id: gameStateRef.current.obstacleId++
        });
      }

      // Update obstacles
      currentObstacles = currentObstacles.map(obs => ({
        ...obs,
        y: obs.y + 5
      })).filter(obs => obs.y < canvas.height);

      // Draw obstacles
      ctx.fillStyle = "#FF3B3B";
      currentObstacles.forEach(obs => {
        ctx.fillRect(obs.x, obs.y, 40, 40);
        ctx.fillStyle = "#FFAA00";
        ctx.fillRect(obs.x + 5, obs.y + 5, 10, 10);
        ctx.fillRect(obs.x + 25, obs.y + 5, 10, 10);
        ctx.fillStyle = "#FF3B3B";
      });

      // Collision detection
      currentObstacles.forEach(obs => {
        if (
          gameStateRef.current.carX < obs.x + 40 &&
          gameStateRef.current.carX + 40 > obs.x &&
          canvas.height - 60 < obs.y + 40 &&
          canvas.height - 60 + 50 > obs.y
        ) {
          gameStateRef.current.gameRunning = false;
          setGameOver(true);
        }
      });

      // Score
      currentObstacles.forEach(obs => {
        if (obs.y > canvas.height - 60 && obs.y < canvas.height - 50) {
          gameStateRef.current.score++;
          setScore(gameStateRef.current.score);
        }
      });

      setObstacles(currentObstacles);

      if (gameStateRef.current.gameRunning) {
        requestAnimationFrame(gameLoop);
      }
    };

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && gameStateRef.current.carX > 50) {
        gameStateRef.current.carX -= 70;
        setCarX(gameStateRef.current.carX);
      }
      if (e.key === "ArrowRight" && gameStateRef.current.carX < 250) {
        gameStateRef.current.carX += 70;
        setCarX(gameStateRef.current.carX);
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    gameLoop();

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [gameStarted, gameOver]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="border-2 border-primary bg-gradient-to-br from-white to-blue-50 dark:from-slate-900 dark:to-slate-800">
        <CardHeader className="text-center">
          <CardTitle>🚗 Pixel Car Game</CardTitle>
          <CardDescription>Use ← → para se mover! Score: {score}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <canvas
            ref={canvasRef}
            width={400}
            height={500}
            className="w-full bg-black rounded-lg mx-auto"
          />
          {!gameStarted ? (
            <Button onClick={startGame} className="w-full" size="lg">
              Iniciar Jogo
            </Button>
          ) : gameOver ? (
            <div className="text-center space-y-2">
              <p className="text-lg font-bold">Game Over! Score: {score}</p>
              <Button onClick={startGame} className="w-full" size="lg">
                Jogar Novamente
              </Button>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { data: projects = [] } = trpc.portfolio.projects.useQuery();
  const { data: skills = [] } = trpc.portfolio.skills.useQuery();
  const { data: socialLinks = [] } = trpc.portfolio.socialLinks.useQuery();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  const techIcons: Record<string, React.ReactNode> = {
    "React": <Code2 className="h-8 w-8" />,
    "Node.js": <Server className="h-8 w-8" />,
    "TypeScript": <Code2 className="h-8 w-8" />,
    "MySQL": <Database className="h-8 w-8" />,
    "Python": <Cpu className="h-8 w-8" />,
    "React Native": <Smartphone className="h-8 w-8" />,
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-black dark:text-white transition-colors duration-300">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 dark:bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 dark:bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-400/5 dark:bg-blue-400/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 border-b border-black/10 dark:border-white/10 bg-white/95 dark:bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 dark:supports-[backdrop-filter]:bg-slate-900/90">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            {APP_LOGO && <img src={APP_LOGO} alt="Logo" className="h-10 w-10 rounded-lg" />}
            <span className="text-2xl font-bold text-primary">{APP_TITLE}</span>
          </div>
          <nav className="hidden gap-8 md:flex">
            <a href="#projects" className="text-sm font-medium hover:text-primary transition-colors">
              Projetos
            </a>
            <a href="#skills" className="text-sm font-medium hover:text-primary transition-colors">
              Skills
            </a>
            <a href="#game" className="text-sm font-medium hover:text-primary transition-colors">
              Game
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contato
            </a>
          </nav>
          <div className="flex gap-2 items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
            {isAuthenticated ? (
              <Button variant="outline" size="sm" asChild>
                <a href="/admin">Painel Admin</a>
              </Button>
            ) : (
              <Button size="sm" asChild>
                <a href={getLoginUrl()}>Entrar</a>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-br from-white via-blue-50 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="container grid gap-12 md:grid-cols-2 md:gap-8 items-center">
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Olá, eu sou um <span className="text-primary">Desenvolvedor</span>
              </h1>
              <p className="text-lg text-black/70 dark:text-white/70">
                Criando experiências digitais modernas e inovadoras com as melhores tecnologias.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild className="gap-2">
                <a href="#projects">
                  Ver Meus Projetos <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Entre em Contato</a>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-96 flex items-center justify-center animate-fadeIn-delay">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/10 dark:from-primary/10 dark:to-primary/5 rounded-3xl blur-2xl" />
            <div className="relative bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-2xl">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <code className="text-sm text-primary font-mono">
                  <div>const developer = {"{"};</div>
                  <div className="ml-4">name: "Seu Nome",</div>
                  <div className="ml-4">passion: "Web Development",</div>
                  <div className="ml-4">skills: ["React", "Node.js", "..."],</div>
                  <div>{"}"};</div>
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Cards */}
      <section className="py-16 md:py-24 bg-black dark:bg-slate-900 text-white">
        <div className="container space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Tecnologias que Domino</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Trabalho com as melhores ferramentas e frameworks do mercado
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(techIcons).map(([tech, icon]) => (
              <Card key={tech} className="bg-white/10 border-white/20 hover:border-primary hover:bg-white/20 transition-all duration-300 group cursor-pointer">
                <CardContent className="pt-6 flex flex-col items-center text-center gap-4">
                  <div className="text-primary group-hover:scale-110 transition-transform duration-300 flex justify-center">
                    {icon}
                  </div>
                  <h3 className="font-semibold text-lg">{tech}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 border-t border-black/10 dark:border-white/10">
        <div className="container space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Meus Projetos</h2>
            <p className="text-black/70 dark:text-white/70 max-w-2xl mx-auto">
              Alguns dos projetos que desenvolvi com foco em qualidade, performance e experiência do usuário.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.length > 0 ? (
              projects.map((project, idx) => (
                <Card
                  key={project.id}
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border-black/10 dark:border-white/10"
                  style={{
                    animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both`,
                  }}
                >
                  {project.imageUrl && (
                    <div className="relative h-48 overflow-hidden bg-black/5 dark:bg-white/5">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{project.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {JSON.parse(project.technologies || "[]").map((tech: string) => (
                          <Badge key={tech} className="bg-primary text-white">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}
                    {project.projectUrl && (
                      <Button variant="outline" size="sm" className="w-full gap-2 border-primary text-primary hover:bg-primary hover:text-white" asChild>
                        <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                          Ver Projeto <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full py-12 text-center">
                <p className="text-black/70 dark:text-white/70">Nenhum projeto adicionado ainda.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32 border-t border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
        <div className="container space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Minhas Skills</h2>
            <p className="text-black/70 dark:text-white/70 max-w-2xl mx-auto">
              Tecnologias e ferramentas que domino para criar soluções de alta qualidade.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
              <Card key={category} className="hover:shadow-lg transition-shadow border-black/10 dark:border-white/10">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categorySkills.map((skill) => (
                      <div key={skill.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-xs text-black/60 dark:text-white/60">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-blue-600 transition-all duration-500"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Game Section */}
      <section id="game" className="py-20 md:py-32 border-t border-black/10 dark:border-white/10 bg-gradient-to-br from-blue-50 to-white dark:from-slate-800 dark:to-slate-900">
        <div className="container space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Teste Seus Reflexos</h2>
            <p className="text-black/70 dark:text-white/70 max-w-2xl mx-auto">
              Divirta-se com um jogo interativo enquanto explora meu portfólio
            </p>
          </div>
          <PixelCarGame />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 border-t border-black/10 dark:border-white/10 bg-black dark:bg-slate-900 text-white">
        <div className="container space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Vamos Conversar?</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Entre em contato comigo através das redes sociais ou envie uma mensagem.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.length > 0 ? (
              socialLinks.map((link) => {
                const icons: Record<string, React.ReactNode> = {
                  github: <Github className="h-5 w-5" />,
                  linkedin: <Linkedin className="h-5 w-5" />,
                  email: <Mail className="h-5 w-5" />,
                };
                return (
                  <Button
                    key={link.id}
                    variant="outline"
                    size="lg"
                    className="gap-2 border-white text-white hover:bg-white hover:text-black"
                    asChild
                  >
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      {icons[link.platform] || <ExternalLink className="h-5 w-5" />}
                      {link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}
                    </a>
                  </Button>
                );
              })
            ) : (
              <p className="text-white/70">Nenhum link social adicionado.</p>
            )}
            {/* GitHub Button */}
            <Button
              variant="outline"
              size="lg"
              className="gap-2 border-white text-white hover:bg-white hover:text-black"
              asChild
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 dark:border-white/10 bg-black dark:bg-slate-950 py-8">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-white/70">
            © 2024 {APP_TITLE}. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="text-sm text-white/70 hover:text-white transition-colors">
              Projetos
            </a>
            <a href="#skills" className="text-sm text-white/70 hover:text-white transition-colors">
              Skills
            </a>
            <a href="#contact" className="text-sm text-white/70 hover:text-white transition-colors">
              Contato
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

