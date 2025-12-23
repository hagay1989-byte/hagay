import React, { useState, useMemo } from 'react';
import { Calendar, AlertTriangle, Clock, CheckCircle, Users, FileText, Plus, Filter, BarChart3, ListChecks, MessageSquare, Paperclip, Bell, X, ChevronDown, ChevronUp } from 'lucide-react';
import { storage } from './storage';

// Mock Data
const TEAM_MEMBERS = ['ולרי', 'חגית', 'יפית', 'אירע', 'ירדן', 'מיכאלה', 'מעיין', 'רונית', 'חגי', 'אלכס', 'מור'];

const SITES = ['מבנה מנהלה', 'מבנה מספנה', 'חוף הים', 'שובר גלים', 'אירועים', 'רציפים'];

const initialProjects = [
  {
    id: 1,
    name: 'שדרוג תאורה בחניון מרכזי',
    site: 'מבנה מנהלה - חניון',
    startDate: '2024-12-15',
    endDate: '2025-01-15',
    status: 'in-progress',
    owner: 'ולרי',
    team: ['ולרי', 'חגית', 'יפית', 'אירע'],
    priority: 'high',
    objective: 'החלפת כל מערכות התאורה הישנות בתאורת LED חסכונית',
    tasks: [
      { id: 1, name: 'סקר תאורה קיימת', status: 'done', assignee: 'ולרי', dueDate: '2024-12-18', dependencies: [] },
      { id: 2, name: 'הזמנת גופי תאורה', status: 'done', assignee: 'חגית', dueDate: '2024-12-20', dependencies: [1] },
      { id: 3, name: 'התקנה קומה 1', status: 'doing', assignee: 'יפית', dueDate: '2024-12-28', dependencies: [2] },
      { id: 4, name: 'התקנה קומה 2', status: 'todo', assignee: 'אירע', dueDate: '2025-01-05', dependencies: [3] },
      { id: 5, name: 'בדיקות חשמל', status: 'todo', assignee: 'ולרי', dueDate: '2025-01-10', dependencies: [4] },
      { id: 6, name: 'אישור בטיחות', status: 'blocked', assignee: 'חגית', dueDate: '2025-01-12', dependencies: [5], blockReason: 'ממתין לבודק חיצוני' }
    ],
    estimatedCost: 85000,
    workOrders: ['WO-2401', 'WO-2402', 'WO-2403'],
    aiInsights: [
      { type: 'risk', message: 'משימה "אישור בטיחות" חסומה 5 ימים - יש לתאם בודק חלופי', severity: 'high' },
      { type: 'suggestion', message: 'כדי לעמוד בדדליין, מומלץ להתחיל משימה "התקנה קומה 2" במקביל', severity: 'medium' }
    ]
  },
  {
    id: 2,
    name: 'תחזוקה שנתית מערכות HVAC',
    site: 'מבנה מספנה - קומות 1-5',
    startDate: '2024-12-10',
    endDate: '2025-01-30',
    status: 'in-progress',
    owner: 'ירדן',
    team: ['ירדן', 'מיכאלה', 'מעיין'],
    priority: 'medium',
    objective: 'תחזוקה מונעת מלאה לכל יחידות המיזוג',
    tasks: [
      { id: 7, name: 'ניקוי פילטרים קומה 1-2', status: 'done', assignee: 'מיכאלה', dueDate: '2024-12-20', dependencies: [] },
      { id: 8, name: 'בדיקת גז קומה 1-2', status: 'doing', assignee: 'מעיין', dueDate: '2024-12-25', dependencies: [7] },
      { id: 9, name: 'ניקוי פילטרים קומה 3-5', status: 'todo', assignee: 'מיכאלה', dueDate: '2025-01-10', dependencies: [] },
      { id: 10, name: 'החלפת חלקים שחוקים', status: 'blocked', assignee: 'ירדן', dueDate: '2025-01-15', dependencies: [8], blockReason: 'חוסר במלאי - חלק 45X-B' }
    ],
    estimatedCost: 45000,
    workOrders: ['WO-2405', 'WO-2406'],
    aiInsights: [
      { type: 'risk', message: 'חלק חילוף 45X-B חסר במלאי - זמן הזמנה 10 ימים', severity: 'high' },
      { type: 'suggestion', message: 'מיכאלה עמוסה - העבר משימה "ניקוי קומה 3-5" למעיין', severity: 'low' }
    ]
  },
  {
    id: 3,
    name: 'שיפוץ חדר שרתים',
    site: 'חוף הים - מתקן טכני',
    startDate: '2025-01-05',
    endDate: '2025-02-15',
    status: 'planned',
    owner: 'רונית',
    team: ['רונית', 'חגי'],
    priority: 'high',
    objective: 'שדרוג מערכות קירור ואבטחת אש בחדר שרתים',
    tasks: [
      { id: 11, name: 'סקר דרישות', status: 'todo', assignee: 'רונית', dueDate: '2025-01-08', dependencies: [] },
      { id: 12, name: 'אישור תקציב', status: 'todo', assignee: 'חגי', dueDate: '2025-01-12', dependencies: [11] },
      { id: 13, name: 'התקנת מערכת קירור', status: 'todo', assignee: 'רונית', dueDate: '2025-01-30', dependencies: [12] }
    ],
    estimatedCost: 120000,
    workOrders: [],
    aiInsights: []
  },
  {
    id: 4,
    name: 'תיקון ושיקום שובר גלים',
    site: 'שובר גלים - קטע צפוני',
    startDate: '2024-12-20',
    endDate: '2025-02-28',
    status: 'in-progress',
    owner: 'אלכס',
    team: ['אלכס', 'מור', 'יפית', 'ירדן', 'חגי'],
    priority: 'high',
    objective: 'תיקון סדקים ושיקום בטון בקטע הצפוני של שובר הגלים לאחר נזקי חורף',
    tasks: [
      { id: 14, name: 'סקר נזקים ומדידות', status: 'done', assignee: 'אלכס', dueDate: '2024-12-23', dependencies: [] },
      { id: 15, name: 'הזמנת חומרי בנייה ימית', status: 'done', assignee: 'מור', dueDate: '2024-12-27', dependencies: [14] },
      { id: 16, name: 'תיקון סדקים - שלב א', status: 'doing', assignee: 'יפית', dueDate: '2025-01-10', dependencies: [15] },
      { id: 17, name: 'יציקת בטון חדש', status: 'todo', assignee: 'ירדן', dueDate: '2025-01-25', dependencies: [16] },
      { id: 18, name: 'איטום והגנה מפני קורוזיה', status: 'todo', assignee: 'חגי', dueDate: '2025-02-10', dependencies: [17] },
      { id: 19, name: 'בדיקת עמידות ואישור סופי', status: 'todo', assignee: 'אלכס', dueDate: '2025-02-25', dependencies: [18] }
    ],
    estimatedCost: 250000,
    workOrders: ['WO-2410', 'WO-2411', 'WO-2412', 'WO-2413'],
    aiInsights: [
      { type: 'suggestion', message: 'מזג האוויר בשבוע הבא צפוי להיות סוער - כדאי לדחות יציקת בטון ל-2 ימים', severity: 'medium' },
      { type: 'risk', message: 'חגי עמוס ב-3 פרויקטים - שקול להוסיף משאב נוסף למשימת האיטום', severity: 'low' }
    ]
  }
];

const statusConfig = {
  'planned': { label: 'מתוכנן', color: 'bg-gray-100 text-gray-700', icon: Calendar },
  'in-progress': { label: 'בביצוע', color: 'bg-blue-100 text-blue-700', icon: Clock },
  'blocked': { label: 'אבן דרך', color: 'bg-purple-100 text-purple-700', icon: AlertTriangle },
  'done': { label: 'הושלם', color: 'bg-green-100 text-green-700', icon: CheckCircle }
};

const taskStatusConfig = {
  'todo': { label: 'לביצוע', column: 'todo' },
  'doing': { label: 'בביצוע', column: 'doing' },
  'blocked': { label: 'אבן דרך', column: 'blocked' },
  'done': { label: 'הושלם', column: 'done' }
};

const priorityConfig = {
  'low': { label: 'נמוכה', color: 'text-gray-600' },
  'medium': { label: 'בינונית', color: 'text-yellow-600' },
  'high': { label: 'גבוהה', color: 'text-red-600' }
};

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [view, setView] = useState('list');
  const [selectedProject, setSelectedProject] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showNewProjectForm, setShowNewProjectForm] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    site: '',
    startDate: '',
    endDate: '',
    status: 'planned',
    owner: '',
    team: [],
    priority: 'medium',
    objective: '',
    estimatedCost: 0
  });

  // Load saved data
  React.useEffect(() => {
    const loadData = async () => {
      try {
        const savedProjects = await storage.get('projects-data');
        if (savedProjects) {
          setProjects(JSON.parse(savedProjects.value));
        }
      } catch (error) {
        console.log('No saved data found, using initial data');
      }
    };
    loadData();
  }, []);

  // Save data
  const saveData = async () => {
    try {
      await storage.set('projects-data', JSON.stringify(projects));
      alert('הנתונים נשמרו בהצלחה!');
    } catch (error) {
      console.error('Error saving data:', error);
      alert('שגיאה בשמירת הנתונים');
    }
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      if (filterStatus !== 'all' && p.status !== filterStatus) return false;
      if (filterPriority !== 'all' && p.priority !== filterPriority) return false;
      return true;
    });
  }, [projects, filterStatus, filterPriority]);

  const handleUpdateProjectStatus = (projectId, newStatus) => {
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, status: newStatus } : p
    ));
  };

  const handleUpdateProject = (projectId, updates) => {
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, ...updates } : p
    ));
  };

  const handleDeleteProject = (projectId) => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק את הפרויקט?')) {
      setProjects(projects.filter(p => p.id !== projectId));
      setSelectedProject(null);
    }
  };

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.site || !newProject.owner) {
      alert('אנא מלא את כל השדות החובה');
      return;
    }

    const project = {
      id: projects.length + 1,
      ...newProject,
      team: newProject.team.length > 0 ? newProject.team : [newProject.owner],
      tasks: [],
      workOrders: [],
      aiInsights: []
    };

    setProjects([...projects, project]);
    setShowNewProjectForm(false);
    setNewProject({
      name: '',
      site: '',
      startDate: '',
      endDate: '',
      status: 'planned',
      owner: '',
      team: [],
      priority: 'medium',
      objective: '',
      estimatedCost: 0
    });
  };

  const NewProjectForm = () => {
    const [teamInput, setTeamInput] = useState('');
    const [localProject, setLocalProject] = useState(newProject);

    const addTeamMember = () => {
      if (teamInput.trim() && !localProject.team.includes(teamInput.trim())) {
        setLocalProject({...localProject, team: [...localProject.team, teamInput.trim()]});
        setTeamInput('');
      }
    };

    const removeTeamMember = (member) => {
      setLocalProject({...localProject, team: localProject.team.filter(m => m !== member)});
    };

    const handleSubmit = () => {
      if (!localProject.name || !localProject.site || !localProject.owner) {
        alert('אנא מלא את כל השדות החובה');
        return;
      }

      const project = {
        id: projects.length + 1,
        ...localProject,
        team: localProject.team.length > 0 ? localProject.team : [localProject.owner],
        tasks: [],
        workOrders: [],
        aiInsights: []
      };

      setProjects([...projects, project]);
      setShowNewProjectForm(false);
      setNewProject({
        name: '',
        site: '',
        startDate: '',
        endDate: '',
        status: 'planned',
        owner: '',
        team: [],
        priority: 'medium',
        objective: '',
        estimatedCost: 0
      });
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setShowNewProjectForm(false)}>
        <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-center p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">פרויקט חדש</h2>
            <button onClick={() => setShowNewProjectForm(false)} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">שם הפרויקט *</label>
                  <input
                    type="text"
                    value={localProject.name}
                    onChange={(e) => setLocalProject({...localProject, name: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    placeholder="לדוגמה: שדרוג תאורה בחניון"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">אתר/מיקום *</label>
                  <select
                    value={localProject.site}
                    onChange={(e) => setLocalProject({...localProject, site: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  >
                    <option value="">בחר אתר</option>
                    {SITES.map(site => (
                      <option key={site} value={site}>{site}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">בעלים/אחראי *</label>
                  <select
                    value={localProject.owner}
                    onChange={(e) => setLocalProject({...localProject, owner: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  >
                    <option value="">בחר אחראי</option>
                    {TEAM_MEMBERS.map(member => (
                      <option key={member} value={member}>{member}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">תאריך התחלה</label>
                  <input
                    type="date"
                    value={localProject.startDate}
                    onChange={(e) => setLocalProject({...localProject, startDate: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">תאריך סיום יעד</label>
                  <input
                    type="date"
                    value={localProject.endDate}
                    onChange={(e) => setLocalProject({...localProject, endDate: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">סטטוס</label>
                  <select
                    value={localProject.status}
                    onChange={(e) => setLocalProject({...localProject, status: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  >
                    <option value="planned">מתוכנן</option>
                    <option value="in-progress">בביצוע</option>
                    <option value="blocked">אבן דרך</option>
                    <option value="done">הושלם</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">עדיפות</label>
                  <select
                    value={localProject.priority}
                    onChange={(e) => setLocalProject({...localProject, priority: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  >
                    <option value="low">נמוכה</option>
                    <option value="medium">בינונית</option>
                    <option value="high">גבוהה</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">עלות משוערת (₪)</label>
                  <input
                    type="number"
                    value={localProject.estimatedCost}
                    onChange={(e) => setLocalProject({...localProject, estimatedCost: Number(e.target.value)})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    placeholder="0"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">מטרת הפרויקט</label>
                  <textarea
                    value={localProject.objective}
                    onChange={(e) => setLocalProject({...localProject, objective: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24"
                    placeholder="תאר את מטרת הפרויקט..."
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">חברי צוות</label>
                  <div className="flex gap-2 mb-2">
                    <select
                      value={teamInput}
                      onChange={(e) => setTeamInput(e.target.value)}
                      className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
                    >
                      <option value="">בחר חבר צוות</option>
                      {TEAM_MEMBERS.map(member => (
                        <option key={member} value={member}>{member}</option>
                      ))}
                    </select>
                    <button
                      onClick={addTeamMember}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      הוסף
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {localProject.team.map((member, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                        {member}
                        <button onClick={() => removeTeamMember(member)} className="text-gray-500 hover:text-red-600">
                          <X size={14} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
            <button
              onClick={() => setShowNewProjectForm(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              ביטול
            </button>
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              צור פרויקט
            </button>
          </div>
        </div>
      </div>
    );
  };

  const calculateProgress = (project) => {
    if (project.tasks.length === 0) return 0;
    const completed = project.tasks.filter(t => t.status === 'done').length;
    return Math.round((completed / project.tasks.length) * 100);
  };

  const getProjectRisk = (project) => {
    const now = new Date();
    const endDate = new Date(project.endDate);
    const daysUntilDeadline = Math.ceil((endDate - now) / (1000 * 60 * 60 * 24));
    const openTasks = project.tasks.filter(t => t.status !== 'done').length;
    const blockedTasks = project.tasks.filter(t => t.status === 'blocked').length;

    if (blockedTasks > 0 && daysUntilDeadline < 14) return 'high';
    if (openTasks > project.tasks.length * 0.7 && daysUntilDeadline < 7) return 'high';
    if (blockedTasks > 0 || (openTasks > project.tasks.length * 0.5 && daysUntilDeadline < 14)) return 'medium';
    return 'low';
  };

  const ProjectCard = ({ project }) => {
    const progress = calculateProgress(project);
    const risk = getProjectRisk(project);
    const StatusIcon = statusConfig[project.status].icon;

    return (
      <div 
        onClick={() => setSelectedProject(project)}
        className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow cursor-pointer"
      >
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.name}</h3>
            <p className="text-sm text-gray-500">{project.site}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig[project.status].color} flex items-center gap-1`}>
            <StatusIcon size={14} />
            {statusConfig[project.status].label}
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users size={16} />
            <span>{project.team.length} חברי צוות</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar size={16} />
            <span>{new Date(project.endDate).toLocaleDateString('he-IL')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className={priorityConfig[project.priority].color}>
              עדיפות {priorityConfig[project.priority].label}
            </span>
          </div>
        </div>

        <div className="mb-3">
          <div className="flex justify-between items-center text-sm mb-1">
            <span className="text-gray-600">התקדמות</span>
            <span className="font-semibold">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {risk !== 'low' && (
          <div className={`flex items-center gap-2 text-sm p-2 rounded ${risk === 'high' ? 'bg-red-50 text-red-700' : 'bg-yellow-50 text-yellow-700'}`}>
            <AlertTriangle size={16} />
            <span className="font-medium">
              {risk === 'high' ? 'סיכון גבוה' : 'סיכון בינוני'}
            </span>
          </div>
        )}
      </div>
    );
  };

  const KanbanView = ({ project }) => {
    const columns = ['todo', 'doing', 'blocked', 'done'];
    
    return (
      <div className="grid grid-cols-4 gap-4 mt-6">
        {columns.map(col => {
          const tasks = project.tasks.filter(t => taskStatusConfig[t.status].column === col);
          return (
            <div key={col} className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-700 mb-4 flex items-center justify-between">
                <span>{taskStatusConfig[col === 'todo' ? 'todo' : col === 'doing' ? 'doing' : col === 'blocked' ? 'blocked' : 'done'].label}</span>
                <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">{tasks.length}</span>
              </h4>
              <div className="space-y-3">
                {tasks.map(task => (
                  <div key={task.id} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                    <p className="font-medium text-gray-900 text-sm mb-2">{task.name}</p>
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span>{task.assignee}</span>
                      <span>{new Date(task.dueDate).toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' })}</span>
                    </div>
                    {task.blockReason && (
                      <div className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded">
                        {task.blockReason}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const TimelineView = ({ project }) => {
    const weeks = [];
    const start = new Date(project.startDate);
    const end = new Date(project.endDate);
    const totalWeeks = Math.ceil((end - start) / (7 * 24 * 60 * 60 * 1000));

    for (let i = 0; i <= totalWeeks; i++) {
      const weekStart = new Date(start);
      weekStart.setDate(start.getDate() + i * 7);
      weeks.push(weekStart);
    }

    return (
      <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex gap-2 mb-4">
          {weeks.map((week, idx) => (
            <div key={idx} className="flex-1 text-center text-xs text-gray-600 border-r border-gray-200 last:border-0">
              {week.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' })}
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {project.tasks.map(task => {
            const taskDate = new Date(task.dueDate);
            const weekIndex = Math.floor((taskDate - start) / (7 * 24 * 60 * 60 * 1000));
            
            return (
              <div key={task.id} className="flex items-center gap-2">
                <div className="w-48 text-sm text-gray-700 truncate">{task.name}</div>
                <div className="flex-1 flex gap-1">
                  {weeks.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`flex-1 h-8 rounded ${idx === weekIndex ? (task.status === 'done' ? 'bg-green-500' : task.status === 'blocked' ? 'bg-red-500' : 'bg-blue-500') : 'bg-gray-100'}`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const ProjectDetails = ({ project, onClose }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isEditing, setIsEditing] = useState(false);
    const [editedProject, setEditedProject] = useState(project);
    
    const progress = calculateProgress(project);
    const risk = getProjectRisk(project);

    const handleSave = () => {
      handleUpdateProject(project.id, editedProject);
      setIsEditing(false);
      setSelectedProject(editedProject);
    };

    const handleCancel = () => {
      setEditedProject(project);
      setIsEditing(false);
    };

    const handleDelete = () => {
      handleDeleteProject(project.id);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          <div className="flex justify-between items-center p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{project.name}</h2>
              <p className="text-gray-600 mt-1">{project.site}</p>
            </div>
            <div className="flex items-center gap-2">
              {!isEditing && (
                <>
                  <button
                    onClick={handleDelete}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    מחק פרויקט
                  </button>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    ערוך פרויקט
                  </button>
                </>
              )}
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
          </div>

          <div className="flex border-b border-gray-200 px-6">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-3 font-medium ${activeTab === 'overview' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
            >
              סקירה
            </button>
            <button 
              onClick={() => setActiveTab('kanban')}
              className={`px-4 py-3 font-medium ${activeTab === 'kanban' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
            >
              ניהולי
            </button>
            <button 
              onClick={() => setActiveTab('timeline')}
              className={`px-4 py-3 font-medium ${activeTab === 'timeline' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
            >
              ציר זמן
            </button>
            <button 
              onClick={() => setActiveTab('activity')}
              className={`px-4 py-3 font-medium ${activeTab === 'activity' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
            >
              פעילות
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {isEditing ? (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-900 mb-4">עריכת פרויקט</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">שם הפרויקט</label>
                          <input
                            type="text"
                            value={editedProject.name}
                            onChange={(e) => setEditedProject({...editedProject, name: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">אתר/מיקום</label>
                          <select
                            value={editedProject.site}
                            onChange={(e) => setEditedProject({...editedProject, site: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                          >
                            {SITES.map(site => (
                              <option key={site} value={site}>{site}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">בעלים</label>
                          <select
                            value={editedProject.owner}
                            onChange={(e) => setEditedProject({...editedProject, owner: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                          >
                            {TEAM_MEMBERS.map(member => (
                              <option key={member} value={member}>{member}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">עדיפות</label>
                          <select
                            value={editedProject.priority}
                            onChange={(e) => setEditedProject({...editedProject, priority: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                          >
                            <option value="low">נמוכה</option>
                            <option value="medium">בינונית</option>
                            <option value="high">גבוהה</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">תאריך התחלה</label>
                          <input
                            type="date"
                            value={editedProject.startDate}
                            onChange={(e) => setEditedProject({...editedProject, startDate: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">תאריך סיום יעד</label>
                          <input
                            type="date"
                            value={editedProject.endDate}
                            onChange={(e) => setEditedProject({...editedProject, endDate: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">סטטוס</label>
                          <select
                            value={editedProject.status}
                            onChange={(e) => setEditedProject({...editedProject, status: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                          >
                            <option value="planned">מתוכנן</option>
                            <option value="in-progress">בביצוע</option>
                            <option value="blocked">אבן דרך</option>
                            <option value="done">הושלם</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">עלות משוערת (₪)</label>
                          <input
                            type="number"
                            value={editedProject.estimatedCost}
                            onChange={(e) => setEditedProject({...editedProject, estimatedCost: Number(e.target.value)})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">מטרה</label>
                          <textarea
                            value={editedProject.objective}
                            onChange={(e) => setEditedProject({...editedProject, objective: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-3">
                        <button
                          onClick={handleCancel}
                          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                        >
                          ביטול
                        </button>
                        <button
                          onClick={handleSave}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                        >
                          שמור שינויים
                        </button>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">התקדמות</p>
                    <p className="text-3xl font-bold text-gray-900">{progress}%</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">משימות</p>
                    <p className="text-3xl font-bold text-gray-900">{project.tasks.filter(t => t.status === 'done').length}/{project.tasks.length}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">רמת סיכון</p>
                    <p className={`text-3xl font-bold ${risk === 'high' ? 'text-red-600' : risk === 'medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                      {risk === 'high' ? 'גבוה' : risk === 'medium' ? 'בינוני' : 'נמוך'}
                    </p>
                  </div>
                </div>

                {project.aiInsights.length > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <AlertTriangle size={18} />
                      תובנות AI
                    </h3>
                    <div className="space-y-2">
                      {project.aiInsights.map((insight, idx) => (
                        <div key={idx} className={`p-3 rounded ${insight.severity === 'high' ? 'bg-red-100 text-red-800' : insight.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                          <p className="text-sm">{insight.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">פרטי פרויקט</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">בעלים</p>
                      <p className="font-medium">{project.owner}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">עדיפות</p>
                      <p className={`font-medium ${priorityConfig[project.priority].color}`}>
                        {priorityConfig[project.priority].label}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">תאריך התחלה</p>
                      <p className="font-medium">{new Date(project.startDate).toLocaleDateString('he-IL')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">תאריך סיום יעד</p>
                      <p className="font-medium">{new Date(project.endDate).toLocaleDateString('he-IL')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">עלות משוערת</p>
                      <p className="font-medium">₪{project.estimatedCost.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Work Orders מקושרים</p>
                      <p className="font-medium">{project.workOrders.length}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">צוות ({project.team.length})</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.team.map((member, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {member}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">מטרה</h3>
                  <p className="text-gray-700">{project.objective}</p>
                </div>
              </div>
            )}

            {activeTab === 'kanban' && <KanbanView project={project} />}
            {activeTab === 'timeline' && <TimelineView project={project} />}
            
            {activeTab === 'activity' && (
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <MessageSquare size={20} className="text-gray-400 mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">דוד כהן עדכן סטטוס משימה</p>
                    <p className="text-xs text-gray-500">לפני 2 שעות</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <Bell size={20} className="text-blue-400 mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">משימה "אישור בטיחות" נחסמה</p>
                    <p className="text-xs text-gray-500">לפני 5 שעות</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <Paperclip size={20} className="text-gray-400 mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">שרה לוי הוסיפה מסמך</p>
                    <p className="text-xs text-gray-500">אתמול 14:30</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">ניהול פרויקטים</h1>
              <p className="text-gray-600 mt-1">תכנון ונראות פרויקטי תחזוקה</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={saveData}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <FileText size={20} />
                שמור נתונים
              </button>
              <button 
                onClick={() => setShowNewProjectForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Plus size={20} />
                פרויקט חדש
              </button>
            </div>
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={() => setView('list')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${view === 'list' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              <ListChecks size={18} className="inline ml-2" />
              רשימה
            </button>
            <button
              onClick={() => setView('kanban')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${view === 'kanban' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              <BarChart3 size={18} className="inline ml-2" />
              ניהולי
            </button>
            <button
              onClick={() => setView('timeline')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${view === 'timeline' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              <Calendar size={18} className="inline ml-2" />
              ציר זמן
            </button>

            <div className="mr-auto relative">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2 rounded-lg font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                <Filter size={18} />
                סינון
                {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              
              {showFilters && (
                <div className="absolute left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-10 w-64">
                  <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-2">סטטוס</label>
                    <select 
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="all">הכל</option>
                      <option value="planned">מתוכנן</option>
                      <option value="in-progress">בביצוע</option>
                      <option value="blocked">אבן דרך</option>
                      <option value="done">הושלם</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">עדיפות</label>
                    <select 
                      value={filterPriority}
                      onChange={(e) => setFilterPriority(e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="all">הכל</option>
                      <option value="low">נמוכה</option>
                      <option value="medium">בינונית</option>
                      <option value="high">גבוהה</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {view === 'list' && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {view === 'kanban' && (
          <div className="grid grid-cols-4 gap-4">
            {['planned', 'in-progress', 'blocked', 'done'].map(status => {
              const projectsInStatus = filteredProjects.filter(p => p.status === status);
              return (
                <div key={status} className="bg-white rounded-lg p-4 border border-gray-200 min-h-[500px]">
                  <h3 className="font-semibold text-gray-700 mb-4 flex items-center justify-between sticky top-0 bg-white pb-2">
                    <span>{statusConfig[status].label}</span>
                    <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
                      {projectsInStatus.length}
                    </span>
                  </h3>
                  <div className="space-y-3">
                    {projectsInStatus.map(project => {
                      const progress = calculateProgress(project);
                      const risk = getProjectRisk(project);
                      return (
                        <div 
                          key={project.id}
                          className="bg-gray-50 p-3 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
                        >
                          <div onClick={() => setSelectedProject(project)}>
                            <p className="font-medium text-gray-900 text-sm mb-2">{project.name}</p>
                            <p className="text-xs text-gray-600 mb-2">{project.site}</p>
                            <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
                              <div 
                                className="h-1.5 rounded-full bg-blue-500"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                              <span>{project.owner}</span>
                              <span>{new Date(project.endDate).toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' })}</span>
                            </div>
                            {risk !== 'low' && (
                              <div className={`text-xs p-1 rounded mb-2 ${risk === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                {risk === 'high' ? '⚠️ סיכון גבוה' : '⚡ סיכון בינוני'}
                              </div>
                            )}
                          </div>
                          <div className="flex gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {['planned', 'in-progress', 'blocked', 'done'].filter(s => s !== status).map(newStatus => (
                              <button
                                key={newStatus}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpdateProjectStatus(project.id, newStatus);
                                }}
                                className="flex-1 text-xs py-1 px-2 rounded bg-white border border-gray-300 hover:bg-gray-100"
                                title={`העבר ל${statusConfig[newStatus].label}`}
                              >
                                →{statusConfig[newStatus].label}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {view === 'timeline' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">ציר זמן - כל הפרויקטים</h3>
              <div className="text-sm text-gray-600">
                <span className="inline-block w-3 h-3 bg-blue-500 rounded mr-2"></span>התקדמות בפועל
                <span className="inline-block w-3 h-3 bg-blue-200 rounded mr-2 ml-4"></span>זמן שעבר
              </div>
            </div>
            <div className="space-y-6">
              {filteredProjects.map(project => {
                const progress = calculateProgress(project);
                const start = new Date(project.startDate);
                const end = new Date(project.endDate);
                const now = new Date();
                
                const totalDays = (end - start) / (1000 * 60 * 60 * 24);
                const daysPassed = Math.max(0, (now - start) / (1000 * 60 * 60 * 24));
                const timeProgress = Math.min(100, (daysPassed / totalDays) * 100);
                const risk = getProjectRisk(project);

                return (
                  <div key={project.id} className="border-b border-gray-200 pb-6 last:border-0 group">
                    <div className="flex items-center justify-between mb-3">
                      <div 
                        onClick={() => setSelectedProject(project)}
                        className="cursor-pointer hover:text-blue-600 flex-1"
                      >
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-gray-900">{project.name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[project.status].color}`}>
                            {statusConfig[project.status].label}
                          </span>
                          {risk !== 'low' && (
                            <span className={`text-xs ${risk === 'high' ? 'text-red-600' : 'text-yellow-600'}`}>
                              {risk === 'high' ? '⚠️ סיכון גבוה' : '⚡ סיכון בינוני'}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{project.site}</p>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {['planned', 'in-progress', 'blocked', 'done'].filter(s => s !== project.status).map(newStatus => (
                          <button
                            key={newStatus}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateProjectStatus(project.id, newStatus);
                            }}
                            className="text-xs py-1 px-3 rounded bg-gray-100 border border-gray-300 hover:bg-gray-200"
                          >
                            →{statusConfig[newStatus].label}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span>{new Date(project.startDate).toLocaleDateString('he-IL')}</span>
                      <span>→</span>
                      <span>{new Date(project.endDate).toLocaleDateString('he-IL')}</span>
                      <span className="mr-auto font-medium">התקדמות: {progress}%</span>
                      <span className="text-gray-500">{project.tasks.length} משימות</span>
                    </div>

                    <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="absolute h-full bg-blue-200 transition-all"
                        style={{ width: `${timeProgress}%` }}
                      />
                      <div 
                        className="absolute h-full bg-blue-500 transition-all"
                        style={{ width: `${progress}%` }}
                      />
                      {timeProgress > progress + 10 && (
                        <div className="absolute inset-0 flex items-center justify-center text-xs text-red-600 font-medium">
                          איחור בלוח זמנים
                        </div>
                      )}
                      {progress === 100 && (
                        <div className="absolute inset-0 flex items-center justify-center text-xs text-white font-medium">
                          ✓ פרויקט הושלם
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectDetails 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

      {showNewProjectForm && <NewProjectForm />}
    </div>
  );
}

export default App;