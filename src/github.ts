async function refreshStars(link: HTMLAnchorElement) {
    const count = link.querySelector("span")!;
    const label = link.dataset.project + " on GitHub";
    count.textContent = "-";
    link.setAttribute("aria-label", label);

    try {
        const response = await fetch(
            "https://api.github.com/repos" + link.pathname,
            {
                cache: "no-store",
                signal: AbortSignal.timeout(8000),
            },
        );
        if (!response.ok) return;

        const { stargazers_count: stars } = await response.json();
        if (!Number.isSafeInteger(stars) || stars < 0) return;

        count.textContent = String(stars);
        link.setAttribute(
            "aria-label",
            label + ", " + stars + (stars === 1 ? " star" : " stars"),
        );
    } catch {
        // Leave the placeholder in place when GitHub is unreachable.
    }
}

function refreshProjects() {
    document
        .querySelectorAll<HTMLAnchorElement>("a.stars")
        .forEach(refreshStars);
}

refreshProjects();
window.addEventListener("pageshow", (event) => {
    if (event.persisted) refreshProjects();
});
