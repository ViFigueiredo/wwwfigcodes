/**
 * Tela de diagnóstico exibida quando o build roda sem as variáveis públicas
 * do Supabase — evita tela branca e diz exatamente o que falta.
 */
const MissingConfigScreen = ({ missing }: { missing: readonly string[] }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
    <div className="max-w-xl w-full bg-white rounded-lg shadow-lg p-8 text-gray-800">
      <h1 className="text-2xl font-bold text-blue-700 mb-2">Configuração ausente no build</h1>
      <p className="mb-4">
        Esta página não conseguiu inicializar o Supabase porque o build foi executado sem
        {missing.length > 1 ? ' as variáveis' : ' a variável'} abaixo:
      </p>
      <ul className="list-disc pl-6 mb-4 font-mono text-sm">
        {missing.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <p className="text-sm text-gray-600">
        Variáveis <code>VITE_*</code> são resolvidas em tempo de build. Configure-as no
        ambiente de build do Cloudflare (Build &gt; Variables and Secrets), nunca apenas como
        variável de runtime do Worker, e refaça o deploy.
      </p>
    </div>
  </div>
);

export default MissingConfigScreen;
