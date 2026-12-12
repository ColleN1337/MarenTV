export interface ShellOptions { platformName: string; isTv: boolean; }
export function renderShell(root: HTMLElement, options: ShellOptions): void {
 const shell=document.createElement("main"); shell.className="app-shell"; shell.setAttribute("aria-label","MarenTV");
 const brand=document.createElement("div"); brand.className="brand-mark"; brand.textContent="M";
 const title=document.createElement("h1"); title.textContent="MarenTV";
 const status=document.createElement("p"); status.className="status"; status.textContent="Development foundation ready";
 const runtime=document.createElement("p"); runtime.className="platform"; runtime.textContent=`Runtime: ${options.platformName}`;
 const note=document.createElement("p"); note.className="note"; note.textContent=options.isTv?"TiVo runtime detected; device compatibility is not yet validated.":"TV-first shell; target-device validation is pending.";
 shell.append(brand,title,status,runtime,note); root.replaceChildren(shell);
}