const number = '5521975114572'

// Cada chave identifica o botão ou a seção que preenche a mensagem.
const messages = {
  general:
    'Olá, Michelle! Visitei o site do Studio e gostaria de saber mais sobre os atendimentos de mega hair.',
  booking:
    'Olá, Michelle! Gostaria de agendar um atendimento de mega hair. Quais horários você tem disponíveis?',
  services:
    'Olá, Michelle! Vi as técnicas de mega hair no seu site e gostaria de ajuda para escolher a mais indicada para o meu cabelo.',
  results:
    'Olá, Michelle! Vi os resultados de antes e depois no seu site e gostaria de saber qual técnica pode me ajudar a conseguir um resultado parecido.',
  courses:
    'Olá, Michelle! Vi o Curso de Mega Hair no site e gostaria de consultar os valores e saber sobre as próximas turmas.',
  hours: 'Olá, Michelle! Qual é o horário de atendimento do Studio?',
  contact:
    'Olá, Michelle! Vim pela seção de contato do site e gostaria de tirar algumas dúvidas sobre mega hair e como funciona o atendimento.',
}

export function whatsappLink(interest: keyof typeof messages) {
  return `https://wa.me/${number}?text=${encodeURIComponent(messages[interest])}`
}
