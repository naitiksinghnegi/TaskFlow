import { useMemo, useState } from 'react';
import { Activity, CalendarDays, Check, CheckCheck, Circle, Clock3, Command, Filter, Inbox, ListTodo, Plus, Search, Sparkles, Trash2, X } from 'lucide-react';

const starter = [
  { id: 1, title: 'Plan the week ahead', note: 'Choose the three outcomes that matter most.', category: 'Personal', priority: 'High', due: '', done: false, created: Date.now() - 4000 },
  { id: 2, title: 'Review project milestones', note: 'Check progress and update the timeline.', category: 'Work', priority: 'Medium', due: '', done: false, created: Date.now() - 3000 },
  { id: 3, title: 'Organize your workspace', note: 'Clear the desk and tidy up digital files.', category: 'Personal', priority: 'Low', due: '', done: true, created: Date.now() - 2000 },
];

const readTasks = () => {
  try { const value = JSON.parse(localStorage.getItem('taskflow-tasks')); return Array.isArray(value) ? value : starter; }
  catch { return starter; }
};

export default function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [filter, setFilter] = useState('All tasks');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [taskCategory, setTaskCategory] = useState('Work');
  const [due, setDue] = useState('');
  const [toast, setToast] = useState('');

  const save = (next) => { setTasks(next); localStorage.setItem('taskflow-tasks', JSON.stringify(next)); };
  const completed = tasks.filter(t => t.done).length;
  const remaining = tasks.length - completed;
  const visible = useMemo(() => tasks.filter(t => {
    const matchesFilter = filter === 'All tasks' || (filter === 'Today' ? t.due === new Date().toISOString().slice(0,10) : filter === 'Upcoming' ? t.due > new Date().toISOString().slice(0,10) : filter === 'Completed' ? t.done : !t.done);
    const matchesCategory = category === 'All' || t.category === category;
    const matchesQuery = (t.title + ' ' + t.note).toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesCategory && matchesQuery;
  }), [tasks, filter, category, query]);

  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    save([{ id: Date.now(), title: title.trim(), note: note.trim(), category: taskCategory, priority, due, done: false, created: Date.now() }, ...tasks]);
    setTitle(''); setNote(''); setDue(''); setPriority('Medium'); setShowForm(false);
    setToast('Task added to your flow'); setTimeout(() => setToast(''), 2200);
  };
  const toggle = (id) => save(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => save(tasks.filter(t => t.id !== id));
  const nav = [
    { name: 'All tasks', icon: Inbox, count: tasks.length },
    { name: 'Today', icon: CalendarDays },
    { name: 'Upcoming', icon: Clock3 },
    { name: 'Completed', icon: CheckCheck, count: completed },
  ];

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark"><ListTodo size={21}/></span><span>taskflow<span className="brand-dot">.</span></span></a>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="nav-list">{nav.map(item => <button key={item.name} className={filter === item.name ? 'nav-item active' : 'nav-item'} onClick={() => setFilter(item.name)}><item.icon size={18}/><span>{item.name}</span>{item.count !== undefined && <small>{item.count}</small>}</button>)}</nav>
      <div className="workspace-label category-label">CATEGORIES <button onClick={() => setCategory('All')} aria-label="Clear category"><Plus size={14}/></button></div>
      {['Work','Personal','Study'].map(c => <button key={c} className={category === c ? 'category active-category' : 'category'} onClick={() => setCategory(category === c ? 'All' : c)}><span className={'category-dot '+c.toLowerCase()} />{c}<span className="category-count">{tasks.filter(t => t.category === c).length}</span></button>)}
      <div className="sidebar-bottom"><div className="focus-card"><div className="focus-icon"><Sparkles size={17}/></div><strong>Small steps add up.</strong><p>Keep showing up. Your progress is happening.</p><div className="progress-track"><span style={{width: tasks.length ? (completed/tasks.length*100)+'%' : '0%'}}/></div><small>{completed} of {tasks.length} completed</small></div><div className="profile"><div className="avatar">N</div><div><strong>Your workspace</strong><small>Personal plan</small></div><span className="online-dot"/></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{filter}</b></div><div className="top-actions"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tasks..." /><kbd>⌘ K</kbd></div><button className="avatar mini">N</button></div></header>
      <section className="content-wrap">
        <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> YOUR PRODUCTIVITY SPACE</div><h1>{filter === 'All tasks' ? 'Make today count.' : filter + '.'}</h1><p className="subtitle">A little progress each day adds up to big results.</p></div><button className="primary-btn" onClick={()=>setShowForm(true)}><Plus size={18}/> New task</button></div>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-icon purple"><ListTodo size={19}/></div><div><span>Total tasks</span><strong>{tasks.length}</strong><small>Across your workspace</small></div></div>
          <div className="stat-card"><div className="stat-icon blue"><Activity size={19}/></div><div><span>In progress</span><strong>{remaining}</strong><small>Ready for your focus</small></div></div>
          <div className="stat-card"><div className="stat-icon green"><CheckCheck size={19}/></div><div><span>Completed</span><strong>{completed}</strong><small>Look at you go</small></div></div>
          <div className="stat-card"><div className="stat-icon orange"><CalendarDays size={19}/></div><div><span>Completion</span><strong>{tasks.length ? Math.round(completed/tasks.length*100) : 0}%</strong><small>Progress so far</small></div></div>
        </div>
        <div className="task-section"><div className="task-heading"><div><h2>Your tasks</h2><p>Keep your priorities close and your momentum going.</p></div><div className="filter-chip"><Filter size={15}/><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option><option>Work</option><option>Personal</option><option>Study</option></select></div></div>
          <div className="task-tabs">{['All tasks','Active','Completed'].map(t=><button key={t} className={(filter===t || (t==='Active' && filter==='All tasks'))?'tab active-tab':'tab'} onClick={()=>setFilter(t==='Active'?'All tasks':t)}>{t}{t==='All tasks' && <span>{tasks.length}</span>}</button>)}</div>
          <div className="task-list">{visible.length ? visible.map(task=><article className={'task-row '+(task.done?'is-done':'')} key={task.id}><button className="check-btn" onClick={()=>toggle(task.id)} aria-label={task.done?'Mark as active':'Complete task'}>{task.done?<span className="checked"><Check size={14}/></span>:<Circle size={21}/>}</button><div className="task-copy"><strong>{task.title}</strong>{task.note && <p>{task.note}</p>}<div className="task-meta"><span className={'tag '+task.category.toLowerCase()}>{task.category}</span><span className={'priority '+task.priority.toLowerCase()}><i/>{task.priority}</span>{task.due && <span className="due"><CalendarDays size={12}/>{new Date(task.due+'T00:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'})}</span>}</div></div><button className="delete-btn" onClick={()=>remove(task.id)} aria-label="Delete task"><Trash2 size={16}/></button></article>) : <div className="empty-state"><div className="empty-icon"><CheckCheck size={25}/></div><strong>{query ? 'No matching tasks' : 'All clear for now'}</strong><p>{query ? 'Try a different search.' : 'Add a task and make your next move.'}</p><button className="text-btn" onClick={()=>setShowForm(true)}><Plus size={15}/> Create a task</button></div>}</div>
        </div>
        <footer>Made for focus. Built for progress. <span>TaskFlow © 2026</span></footer>
      </section>
    </main>
    {showForm && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><form className="task-modal" onSubmit={addTask}><div className="modal-head"><div><span className="eyebrow">NEW ITEM</span><h2>Create a task</h2></div><button type="button" className="close-btn" onClick={()=>setShowForm(false)}><X size={19}/></button></div><label>Task name<input autoFocus required maxLength={100} value={title} onChange={e=>setTitle(e.target.value)} placeholder="What needs to get done?"/></label><label>Notes <span className="optional">OPTIONAL</span><textarea rows="3" value={note} onChange={e=>setNote(e.target.value)} placeholder="Add a little context..."/></label><div className="form-grid"><label>Category<select value={taskCategory} onChange={e=>setTaskCategory(e.target.value)}><option>Work</option><option>Personal</option><option>Study</option></select></label><label>Priority<select value={priority} onChange={e=>setPriority(e.target.value)}><option>Low</option><option>Medium</option><option>High</option></select></label></div><label>Due date<input type="date" value={due} onChange={e=>setDue(e.target.value)}/></label><div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Add task</button></div></form></div>}
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}