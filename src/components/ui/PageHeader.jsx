function PageHeader({ eyebrow, title, children, backgroundImage }) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-sand/60">
      {backgroundImage && (
        <div aria-hidden="true" className="absolute inset-0">
          <img src={backgroundImage} alt="" className="h-full w-full object-cover object-[center_55%]" />
          <div className="absolute inset-0 bg-cream/80" />
        </div>
      )}
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow && <p className="eyebrow animate-fade-up">{eyebrow}</p>}
        <h1 className="mt-3 animate-fade-up text-4xl font-semibold text-ink [animation-delay:80ms] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {children && (
          <p className="mt-4 max-w-2xl animate-fade-up text-base leading-relaxed text-muted [animation-delay:160ms] sm:text-lg">
            {children}
          </p>
        )}
      </div>
    </header>
  );
}
export default PageHeader;
