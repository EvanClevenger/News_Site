import { renderHome } from "./pages/home";

const outlet = document.getElementById("app") as HTMLElement;

function render() {
  outlet.innerHTML = renderHome();
}
render();
