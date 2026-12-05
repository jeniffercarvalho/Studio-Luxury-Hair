const number = '5521983730618'

// Cada chave identifica o botão ou a seção que preenche a mensagem.
const messages = {
  general:
    'Olá! Visitei o site do Studio e gostaria de saber mais sobre os atendimentos de mega hair.',
  booking:
    'Olá! Gostaria de agendar um atendimento de mega hair. Quais horários você tem disponíveis?',
  services:
    'Olá! Vi as técnicas de mega hair no seu site e gostaria de ajuda para escolher a mais indicada para o meu cabelo.',
  results:
    'Olá! Vi os resultados de antes e depois no seu site e gostaria de saber qual técnica pode me ajudar a conseguir um resultado parecido.',
  courses:
    'Olá! Vi o Curso de Mega Hair no site e gostaria de consultar os valores e saber sobre as próximas turmas.',
  hours: 'Olá! Qual é o horário de atendimento do Studio Luxury Hair?',
  contact:
    'Olá! Vim pela seção de contato do site e gostaria de tirar algumas dúvidas sobre mega hair e como funciona o atendimento.',
}

export function whatsappMessageUrl(message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function whatsappLink(interest: keyof typeof messages) {
  return whatsappMessageUrl(messages[interest])
}
