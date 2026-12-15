import { useEffect, useMemo, useState } from "react";
import { Search, Github, Star, GitFork, ExternalLink, Heart, Code2, Users, BookOpen, AlertCircle, Loader2, ChevronLeft, ChevronRight, X, ArrowUpRight } from "lucide-react";

type Repo = {
  id: number; name: string; full_name: string; description: string | null;
  html_url: string; stargazers_count: number; forks_count: number;
  language: string | null; updated_at: string; topics?: string[];
  owner: { login: string; avatar_url: string; html_url: string };
};
type User = { id: number; login: string; avatar_url: string; html_url: string; type: string };
type SearchMode = "repositories" | "users";
const API = "https://api.github.com";
const readFavorites = (): number[] => {
  try { const value = JSON.parse(localStorage.getItem("github-explorer-favorites") || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
};

export default function App() {
  const [mode, setMode] = useState<SearchMode>("repositories");
  const [query, setQuery] = useState("react");
  const [submitted, setSubmitted] = useState("react");
  const [repos, setRepos] = useState<Repo[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState<number[]>(readFavorites);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selected, setSelected] = useState<Repo | null>(null);
  const [sort, setSort] = useState("best-match");

  useEffect(() => { localStorage.setItem("github-explorer-favorites", JSON.stringify(favorites)); }, [favorites]);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      if (!submitted.trim()) { setRepos([]); setUsers([]); setTotal(0); return; }
      setLoading(true); setError("");
      try {
        const endpoint = mode === "repositories"
          ? `${API}/search/repositories?q=${encodeURIComponent(submitted)}&sort=${sort === "best-match" ? "" : sort}&order=desc&per_page=12&page=${page}`
          : `${API}/search/users?q=${encodeURIComponent(submitted)}&per_page=12&page=${page}`;
        const response = await fetch(endpoint, { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } });
        if (response.status === 403 || response.status === 429) throw new Error("GitHub API rate limit reached. Please wait a minute and try again.");
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}. Please check your search and try again.`);
        const data = await response.json();
        setTotal(data.total_count || 0);
        if (mode === "repositories") setRepos(data.items || []); else setUsers(data.items || []);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message || "Something went wrong.");
      } finally { if (!controller.signal.aborted) setLoading(false); }
    };
    load();
    return () => controller.abort();
  }, [submitted, mode, page, sort]);

  const visibleRepos = useMemo(() => favoritesOnly ? repos.filter(repo => favorites.includes(repo.id)) : repos, [repos, favoritesOnly, favorites]);
  const toggleFavorite = (id: number) => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const submitSearch = (event: React.FormEvent) => { event.preventDefault(); setPage(1); setSubmitted(query.trim()); setFavoritesOnly(false); };
  const changeMode = (next: SearchMode) => { setMode(next); setPage(1); setFavoritesOnly(false); };
  const formatNumber = (value: number) => new Intl.NumberFormat("en", { notation: value > 9999 ? "compact" : "standard" }).format(value);
  const totalPages = Math.max(1, Math.min(100, Math.ceil(total / 12)));

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-icon"><Github size={22}/></span><span>GitHub<span className="brand-accent"> Explorer</span></span></a>
      <div className="top-meta"><span className="live-dot"/> Live public GitHub data <a href="https://docs.github.com/en/rest" target="_blank" rel="noreferrer">API docs <ArrowUpRight size={13}/></a></div>
    </header>
    <section className="hero">
      <div className="eyebrow"><Code2 size={14}/> DEVELOPER DISCOVERY</div>
      <h1>Find your next <span>inspiration.</span></h1>
      <p>Explore open-source projects and developers from across GitHub.</p>
      <form className="searchbar" onSubmit={submitSearch}>
        <Search size={20}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={mode === "repositories" ? "Search repositories, topics, languages..." : "Search GitHub users..."} aria-label="Search GitHub"/>
        {query && <button type="button" className="clear-btn" onClick={() => setQuery("")} aria-label="Clear search"><X size={16}/></button>}
        <button className="search-btn" type="submit" disabled={!query.trim()}>Search</button>
      </form>
      <div className="quick-search"><span>Try:</span>{["react dashboard","typescript","next.js","machine learning"].map(term=><button key={term} onClick={()=>{setQuery(term);setSubmitted(term);setPage(1);setFavoritesOnly(false);setMode("repositories");}}>{term}</button>)}</div>
    </section>
    <section className="content">
      <div className="toolbar">
        <div className="tabs">
          <button className={mode==="repositories"?"active":""} onClick={()=>changeMode("repositories")}><BookOpen size={16}/> Repositories</button>
          <button className={mode==="users"?"active":""} onClick={()=>changeMode("users")}><Users size={16}/> Users</button>
        </div>
        <div className="toolbar-right">
          {mode==="repositories" && <select value={sort} onChange={e=>{setSort(e.target.value);setPage(1);}} aria-label="Sort repositories"><option value="best-match">Best match</option><option value="stars">Most stars</option><option value="forks">Most forks</option><option value="updated">Recently updated</option></select>}
          {mode==="repositories" && <button className={favoritesOnly?"filter active-filter":"filter"} onClick={()=>setFavoritesOnly(v=>!v)}><Heart size={15} fill={favoritesOnly?"currentColor":"none"}/> Saved ({favorites.length})</button>}
        </div>
      </div>
      <div className="results-heading"><div><h2>{favoritesOnly?"Saved repositories":mode==="repositories"?"Explore repositories":"Explore developers"}</h2><p>{loading?"Fetching live results…":`${formatNumber(total)} results for “${submitted}”`}</p></div><span className="api-tag"><span/> GITHUB API</span></div>
      {error && <div className="error-state"><AlertCircle size={20}/><div><strong>Unable to load results</strong><p>{error}</p></div><button onClick={()=>setSubmitted(value=>value)}>Retry</button></div>}
      {loading && <div className="loading-state"><Loader2 className="spin" size={26}/><span>Searching GitHub…</span></div>}
      {!loading && !error && mode==="repositories" && visibleRepos.length===0 && <div className="empty-state"><Github size={34}/><strong>{favoritesOnly?"No saved repositories on this page":"No repositories found"}</strong><p>{favoritesOnly?"Save repositories with the heart icon to see them here.":"Try a different keyword or search topic."}</p></div>}
      {!loading && !error && mode==="users" && users.length===0 && <div className="empty-state"><Users size={34}/><strong>No users found</strong><p>Try another username or keyword.</p></div>}
      {!loading && !error && mode==="repositories" && <div className="repo-grid">{visibleRepos.map(repo=><article className="repo-card" key={repo.id}>
        <div className="card-top"><div className="repo-mark"><Github size={18}/></div><button className={favorites.includes(repo.id)?"heart saved":"heart"} onClick={()=>toggleFavorite(repo.id)} aria-label={favorites.includes(repo.id)?"Remove saved repository":"Save repository"}><Heart size={17} fill={favorites.includes(repo.id)?"currentColor":"none"}/></button></div>
        <a className="repo-name" href={repo.html_url} target="_blank" rel="noreferrer">{repo.full_name}<ExternalLink size={13}/></a>
        <p className="repo-description">{repo.description || "No description provided by this repository."}</p>
        <div className="repo-stats"><span>{repo.language && <><i className="language-dot"/>{repo.language}</>}</span><span><Star size={14}/>{formatNumber(repo.stargazers_count)}</span><span><GitFork size={14}/>{formatNumber(repo.forks_count)}</span></div>
        <div className="card-footer"><button onClick={()=>setSelected(repo)}>Quick view <ArrowUpRight size={14}/></button><span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span></div>
      </article>)}</div>}
      {!loading && !error && mode==="users" && <div className="user-grid">{users.map(user=><a className="user-card" href={user.html_url} target="_blank" rel="noreferrer" key={user.id}><img src={user.avatar_url} alt={user.login}/><div><strong>{user.login}</strong><span>{user.type}</span></div><ExternalLink size={15}/></a>)}</div>}
      {!loading && !error && total>12 && <div className="pagination"><span>Page {page} of {totalPages}</span><div><button disabled={page<=1} onClick={()=>setPage(p=>p-1)} aria-label="Previous page"><ChevronLeft size={17}/></button><button disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)} aria-label="Next page"><ChevronRight size={17}/></button></div></div>}
    </section>
    <footer><span>Built with React, TypeScript & GitHub REST API</span><span>Data provided by <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a></span></footer>
    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-label="Repository details" onClick={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close details"><X size={18}/></button>
      <div className="modal-title"><Github size={24}/><div><span>REPOSITORY</span><h2>{selected.full_name}</h2></div></div>
      <p>{selected.description || "No description provided."}</p>
      <div className="modal-stats"><span><Star size={17}/>{formatNumber(selected.stargazers_count)} stars</span><span><GitFork size={17}/>{formatNumber(selected.forks_count)} forks</span><span><Code2 size={17}/>{selected.language || "Not specified"}</span></div>
      {selected.topics && selected.topics.length>0 && <div className="topics">{selected.topics.map(topic=><span key={topic}>{topic}</span>)}</div>}
      <div className="modal-actions"><button className="filter" onClick={()=>toggleFavorite(selected.id)}><Heart size={16} fill={favorites.includes(selected.id)?"currentColor":"none"}/>{favorites.includes(selected.id)?"Saved":"Save repository"}</button><a href={selected.html_url} target="_blank" rel="noreferrer">Open on GitHub <ExternalLink size={15}/></a></div>
    </section></div>}
  </main>;
}