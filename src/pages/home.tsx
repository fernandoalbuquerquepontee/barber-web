import { ArrowRight, ScissorsIcon } from "lucide-react";

import heroBg from "@/assets/heroBg.jpeg";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Badge } from "@/components/ui/badge";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MagicCard } from "@/components/ui/magic-card";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/providers/theme-provider";

export function HomePage() {
  const { theme } = useTheme();

  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden">
      <div className="relative z-10 container mx-auto px-6">
        <Header />
      </div>

      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-25 blur-[2px]"
      />

      <BlurFade
        delay={0.25}
        inView
        className="relative z-10 container mx-auto flex flex-1 flex-col items-center justify-between gap-10 px-6 py-8 lg:flex-row"
      >
        <div className="flex max-w-lg flex-col gap-4 2xl:max-w-xl 2xl:gap-7">
          <Badge
            variant="outline"
            className="text-muted-foreground text-xs font-medium"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-white" />
            SOBRAL - CEARÁ
          </Badge>

          <h1 className="text-4xl leading-tight 2xl:text-5xl">
            A arte do cuidado masculino em sua forma mais pura.
          </h1>

          <h4 className="text-muted-foreground text-sm 2xl:text-base">
            Precisão clássica e estética contemporânea em um ambiente reservado,
            com atendimento exclusivo e hora marcada.
          </h4>

          <div className="flex gap-3">
            <Button size="lg">Agendar Horário</Button>
            <Button size="lg" variant="outline">
              Minhas Reservas
            </Button>
          </div>

          <Separator className="my-1 2xl:my-3" />

          <div className="flex items-center justify-between">
            <div className="text-center">
              <h2 className="text-lg font-bold 2xl:text-xl">4.9</h2>
              <span className="text-muted-foreground text-xs 2xl:text-sm">
                Avaliação
              </span>
            </div>
            <div className="text-center">
              <h2 className="text-lg font-bold 2xl:text-xl">340+</h2>
              <span className="text-muted-foreground text-xs 2xl:text-sm">
                Clientes
              </span>
            </div>
            <div className="text-center">
              <h2 className="text-lg font-bold 2xl:text-xl">Ter-Sáb</h2>
              <span className="text-muted-foreground text-xs 2xl:text-sm">
                09h-21h
              </span>
            </div>
          </div>
        </div>

        <Card className="w-full max-w-md border-none bg-transparent p-0 shadow-none 2xl:max-w-lg">
          <MagicCard
            gradientColor={theme === "dark" ? "#262626" : "#D9D9D955"}
            className="p-0"
          >
            <CardHeader className="flex flex-row items-center justify-between border-b p-4">
              <div className="flex flex-col gap-0.5">
                <CardDescription className="text-xs">MENU</CardDescription>
                <CardTitle className="text-base">Serviços & Preços</CardTitle>
              </div>
              <ScissorsIcon className="text-muted-foreground size-4" />
            </CardHeader>

            <CardContent className="flex flex-col gap-3 p-4 2xl:gap-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">
                    Corte de Cabelo Masculino
                  </span>
                  <span className="text-muted-foreground text-xs">
                    Tesoura, máquina e acabamento
                  </span>
                </div>
                <span className="text-sm font-medium">R$ 45,00</span>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">Barba Completa</span>
                  <span className="text-muted-foreground text-xs">
                    Toalha quente e navalha
                  </span>
                </div>
                <span className="text-sm font-medium">R$ 35,00</span>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">
                    Combo: Cabelo + Barba
                  </span>
                  <span className="text-muted-foreground text-xs">
                    Experiência completa de grooming
                  </span>
                </div>
                <span className="text-sm font-medium">R$ 70,00</span>
              </div>
            </CardContent>

            <CardFooter className="flex items-center justify-between border-t p-4">
              <span className="text-muted-foreground text-xs">
                Atendimento exclusivo
              </span>
              <Button variant="ghost" size="sm" className="h-auto p-0">
                Agendar horário <ArrowRight />
              </Button>
            </CardFooter>
          </MagicCard>
        </Card>
      </BlurFade>

      <div className="relative z-10">
        <Footer />
      </div>
    </section>
  );
}
