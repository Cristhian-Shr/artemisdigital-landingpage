import Image from "next/image";

type LogoProps = { className?: string; size?: "sm" | "lg" };

// Logo oficial da Artemis Digital (arquivos em /public, fundo transparente).
// "sm": símbolo + escrita lado a lado (cabeçalho). "lg": logo completa empilhada (rodapé).
export default function Logo({ className = "", size = "sm" }: LogoProps) {
  if (size === "lg") {
    return (
      <Image
        src="/logo-artemis.png"
        alt="Artemis Digital"
        width={700}
        height={494}
        className={`h-auto w-44 ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo-simbolo.png"
        alt=""
        width={240}
        height={132}
        priority
        className="h-7 w-auto"
      />
      <Image
        src="/logo-escrita.png"
        alt="Artemis Digital"
        width={520}
        height={113}
        priority
        className="h-7 w-auto"
      />
    </span>
  );
}

export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <Image src="/logo-simbolo.png" alt="" width={240} height={132} className={className} />
  );
}
