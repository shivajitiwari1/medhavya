export default function ContactHero() {
  return (
    <section className="page-intro relative overflow-hidden text-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-brand-orange/10 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <h1 className="heading-xl mb-4">Discuss your project</h1>
        <p className="lead mx-auto max-w-xl">
          Request a consultation for custom software, an AI workflow or help choosing a product.
        </p>
      </div>
    </section>
  )
}
