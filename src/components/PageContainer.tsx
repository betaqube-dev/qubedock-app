type PageContainerProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

function PageContainer({ title, subtitle, children }: PageContainerProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        {subtitle ? <p className="text-sm text-slate-400">{subtitle}</p> : null}
      </div>
      {children}
    </div>
  );
}

export default PageContainer;
