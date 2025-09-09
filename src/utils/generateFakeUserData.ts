export function generateFakeUserData() {
  // CPF válido
  const rand = () => Math.floor(Math.random() * 9);
  const calcDigit = (base: number[]) => {
    const sum = base.reduce((acc, curr, i) => acc + curr * (base.length + 1 - i), 0);
    const rest = sum % 11;
    return rest < 2 ? 0 : 11 - rest;
  };

  const baseCpf = Array.from({ length: 9 }, rand);
  baseCpf.push(calcDigit(baseCpf));
  baseCpf.push(calcDigit(baseCpf));
  const cpf = baseCpf.join('');

  // IP aleatório estilo IPv4
  const randomOctet = () => Math.floor(Math.random() * 254) + 1;
  const ip = `${randomOctet()}.${randomOctet()}.${randomOctet()}.${randomOctet()}`;

  // Nome fake pra compor e-mail (opcionalmente pode usar nome real)
  const nomesFake = ['joao', 'maria', 'carlos', 'ana', 'pedro', 'luana', 'thiago', 'jessica'];
  const sobrenomesFake = ['silva', 'souza', 'almeida', 'pereira', 'oliveira', 'santos'];
  const nome = nomesFake[Math.floor(Math.random() * nomesFake.length)];
  const sobrenome = sobrenomesFake[Math.floor(Math.random() * sobrenomesFake.length)];

  // Email fake válido
  const email = `${nome}.${sobrenome}${Math.floor(Math.random() * 9999)}@inboxmail.cc`;

  return {
    cpf,
    ip,
    email
  };
}