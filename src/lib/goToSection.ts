// Rola até a seção; em páginas sem ela (ex.: um post), volta para a página inicial.
export function goToSection(id: string) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: 'smooth' });
  else window.location.href = `/#${id}`;
}
