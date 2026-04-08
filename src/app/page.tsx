
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center w-full mb-8">
          <img
            src="/noton.png"
            alt="Logomarca Noton"
            className="w-2xl h-auto mb-6 mx-auto"
            style={{ display: 'block' }}
          />
          <h1 className="text-6xl font-bold text-center sm:text-left">
            Comércio de Móveis e decoração
          </h1>
        </div>
        <p className="text-2xl text-center sm:text-left">
          Aguarde, estamos preparando algo incrível para você! Em breve, lançaremos nosso site de comércio de móveis e decoração. Fique atento para novidades e ofertas exclusivas. Obrigado por sua paciência!
        </p>
      </main>
    </div>
  );
}
