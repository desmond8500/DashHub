const defaultKinto='https://dashhub.yonkou.info/v1/'
const SyncFields={
 props:['config'],
 data(){return {mode:this.config?(this.config.mode||'node'):'kinto',url:this.config?.url||defaultKinto,user:this.config?.user||'',token:this.config?.token||''}},
 render(){
  const h=Vue.h,k=this.mode==='kinto'
  const input=(field,label,type,placeholder)=>h('label',[label,h('input',{name:field,type,required:true,placeholder,value:this[field],onInput:e=>{this[field]=e.target.value;if(field!=='token')this.token=''}})])
  return h('div',{style:'display:grid;gap:12px'},[
    h('label',['Service',h('select',{name:'mode',value:this.mode,onChange:e=>{this.mode=e.target.value;this.token='';this.url=this.mode==='kinto'?defaultKinto:''}},[h('option',{value:'kinto'},'Kinto'),h('option',{value:'node'},'DashHub Node.js')])]),
    input('url',k?'Adresse de l’API Kinto':'Adresse du serveur','url','https://…'),
    k?input('user','Identifiant Kinto','text','Identifiant du compte'):null,
    input('token',k?'Mot de passe Kinto':'Clé privée du serveur','password',''),
    h('p',(k?'Collection privée dashhub dans le bucket default. ':'')+'Les identifiants sont mémorisés dans ce navigateur. Le serveur reçoit le catalogue complet.')
  ])
 }
}
const TaskList={
 props:['app'],emits:['save'],
 data:()=>({draft:'',editing:null,title:''}),
 computed:{
  items(){return this.app.tasks||[]},
  done(){return this.items.filter(t=>t.done).length}
 },
 methods:{
  add(){
   if(!this.draft.trim())return
   this.app.tasks=[...this.items,{id:crypto.randomUUID(),text:this.draft.trim(),done:false}]
   this.draft=''
   this.$emit('save')
  },
  rename(task){
   if(!this.title.trim())return
   task.text=this.title.trim()
   this.editing=null
   this.$emit('save')
  },
  remove(task){
   if(!confirm('Supprimer cette tâche ?'))return
   this.app.tasks=this.items.filter(t=>t.id!==task.id)
   this.$emit('save')
  }
 },
 render:(()=>{const { resolveComponent: _resolveComponent, createVNode: _createVNode, toDisplayString: _toDisplayString, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode, createElementVNode: _createElementVNode, vModelText: _vModelText, withDirectives: _withDirectives, withModifiers: _withModifiers, renderList: _renderList, Fragment: _Fragment, vModelCheckbox: _vModelCheckbox, normalizeClass: _normalizeClass } = Vue

return function render(_ctx, _cache) {
  const _component_i_v = _resolveComponent("i-v")

  return (_openBlock(), _createElementBlock("div", { class: "taskbox" }, [
    _createElementVNode("button", {
      class: "taskopen",
      onClick: $event => (_ctx.$refs.panel.showModal())
    }, [
      _createVNode(_component_i_v, { n: "ListChecks" }),
      _createTextVNode(" Tâches "),
      (_ctx.items.length)
        ? (_openBlock(), _createElementBlock("span", { key: 0 }, _toDisplayString(_ctx.done) + " / " + _toDisplayString(_ctx.items.length), 1 /* TEXT */))
        : (_openBlock(), _createElementBlock("span", { key: 1 }, "+")),
      (_ctx.items.length)
        ? (_openBlock(), _createElementBlock("progress", {
            key: 2,
            value: _ctx.done,
            max: _ctx.items.length,
            "aria-label": "Progression"
          }, null, 8 /* PROPS */, ["value", "max"]))
        : _createCommentVNode("v-if", true)
    ], 8 /* PROPS */, ["onClick"]),
    _createElementVNode("dialog", {
      ref: "panel",
      "aria-label": "Liste des tâches"
    }, [
      _createElementVNode("div", { class: "row" }, [
        _createElementVNode("div", null, [
          _createElementVNode("h3", null, _toDisplayString(_ctx.app.name), 1 /* TEXT */),
          _createElementVNode("small", null, _toDisplayString(_ctx.items.length-_ctx.done) + " à faire · " + _toDisplayString(_ctx.done) + " terminées", 1 /* TEXT */)
        ]),
        _createElementVNode("button", {
          class: "plain",
          "aria-label": "Fermer",
          onClick: $event => (_ctx.$refs.panel.close())
        }, [
          _createVNode(_component_i_v, { n: "X" })
        ], 8 /* PROPS */, ["onClick"])
      ]),
      _createElementVNode("form", {
        class: "taskform",
        onSubmit: _withModifiers(_ctx.add, ["prevent"])
      }, [
        _withDirectives(_createElementVNode("input", {
          autofocus: "",
          required: "",
          maxlength: "250",
          "onUpdate:modelValue": $event => ((_ctx.draft) = $event),
          placeholder: "Nouvelle tâche",
          "aria-label": "Nouvelle tâche"
        }, null, 8 /* PROPS */, ["onUpdate:modelValue"]), [
          [_vModelText, _ctx.draft]
        ]),
        _createElementVNode("button", {
          class: "primary",
          disabled: !_ctx.draft.trim()
        }, "Ajouter", 8 /* PROPS */, ["disabled"])
      ], 40 /* PROPS, NEED_HYDRATION */, ["onSubmit"]),
      (!_ctx.items.length)
        ? (_openBlock(), _createElementBlock("p", { key: 0 }, "Ajoute la première tâche de cette application."))
        : _createCommentVNode("v-if", true),
      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.items, (task) => {
        return (_openBlock(), _createElementBlock("div", {
          class: "taskline",
          key: task.id
        }, [
          (_ctx.editing===task.id)
            ? (_openBlock(), _createElementBlock("form", {
                key: 0,
                class: "taskform",
                onSubmit: _withModifiers($event => (_ctx.rename(task)), ["prevent"])
              }, [
                _withDirectives(_createElementVNode("input", {
                  required: "",
                  "aria-label": "Modifier la tâche",
                  maxlength: "250",
                  "onUpdate:modelValue": $event => ((_ctx.title) = $event)
                }, null, 8 /* PROPS */, ["onUpdate:modelValue"]), [
                  [_vModelText, _ctx.title]
                ]),
                _createElementVNode("button", {
                  class: "primary",
                  disabled: !_ctx.title.trim()
                }, "OK", 8 /* PROPS */, ["disabled"]),
                _createElementVNode("button", {
                  type: "button",
                  onClick: $event => (_ctx.editing=null)
                }, "Annuler", 8 /* PROPS */, ["onClick"])
              ], 40 /* PROPS, NEED_HYDRATION */, ["onSubmit"]))
            : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                _createElementVNode("label", {
                  class: _normalizeClass({finished:task.done})
                }, [
                  _withDirectives(_createElementVNode("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": $event => ((task.done) = $event),
                    onChange: $event => (_ctx.$emit('save'))
                  }, null, 40 /* PROPS, NEED_HYDRATION */, ["onUpdate:modelValue", "onChange"]), [
                    [_vModelCheckbox, task.done]
                  ]),
                  _createTextVNode(_toDisplayString(task.text), 1 /* TEXT */)
                ], 2 /* CLASS */),
                _createElementVNode("button", {
                  class: "plain",
                  title: "Renommer la tâche",
                  onClick: $event => {_ctx.editing=task.id;_ctx.title=task.text}
                }, [
                  _createVNode(_component_i_v, { n: "Pencil" })
                ], 8 /* PROPS */, ["onClick"]),
                _createElementVNode("button", {
                  class: "plain",
                  title: "Supprimer la tâche",
                  onClick: $event => (_ctx.remove(task))
                }, [
                  _createVNode(_component_i_v, { n: "Trash2" })
                ], 8 /* PROPS */, ["onClick"])
              ], 64 /* STABLE_FRAGMENT */))
        ]))
      }), 128 /* KEYED_FRAGMENT */))
    ], 512 /* NEED_PATCH */)
  ]))
}})()
}
function validate(rows){
 if(!Array.isArray(rows)||new Set(rows.map(a=>a.id)).size!==rows.length||!rows.every(a=>Number.isSafeInteger(a.id)&&(a.tasks===undefined||(Array.isArray(a.tasks)&&new Set(a.tasks.map(t=>t.id)).size===a.tasks.length&&a.tasks.every(t=>typeof t.id==='string'&&typeof t.text==='string'&&typeof t.done==='boolean')))&&typeof a.name==='string'&&typeof a.type==='string'&&/^#[0-9a-f]{6}$/i.test(a.color)&&Object.hasOwn(lucide.icons,a.icon)&&['site','repo','release'].every(k=>!a[k]||(typeof a[k]==='string'&&/^https?:\/\//i.test(a[k])))))throw Error('Catalogue invalide')
}
const render=(()=>{const { resolveComponent: _resolveComponent, createVNode: _createVNode, createTextVNode: _createTextVNode, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, toDisplayString: _toDisplayString, normalizeClass: _normalizeClass, vModelText: _vModelText, withDirectives: _withDirectives, vModelSelect: _vModelSelect, normalizeStyle: _normalizeStyle, createCommentVNode: _createCommentVNode, withModifiers: _withModifiers } = Vue

return function render(_ctx, _cache) {
  const _component_i_v = _resolveComponent("i-v")

  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("aside", null, [
      _createElementVNode("strong", null, [
        _createVNode(_component_i_v, { n: "Layers" }),
        _createTextVNode("DashHub")
      ]),
      _createElementVNode("small", null, "ESPACE DE TRAVAIL"),
      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.tabs, (t, j) => {
        return (_openBlock(), _createElementBlock("button", {
          class: _normalizeClass({active:_ctx.tab===j}),
          onClick: $event => {_ctx.tab=j;_ctx.q=''}
        }, [
          _createVNode(_component_i_v, {
            n: t[1]
          }, null, 8 /* PROPS */, ["n"]),
          _createTextVNode(_toDisplayString(t[0]), 1 /* TEXT */),
          _createElementVNode("em", null, _toDisplayString(_ctx.apps.filter(a=>_ctx.match(a,j)).length), 1 /* TEXT */)
        ], 10 /* CLASS, PROPS */, ["onClick"]))
      }), 256 /* UNKEYED_FRAGMENT */)),
      _createElementVNode("a", {
        href: "https://github.com/desmond8500",
        target: "_blank",
        rel: "noopener"
      }, [
        _createVNode(_component_i_v, { n: "Github" }),
        _createTextVNode("desmond8500"),
        _createVNode(_component_i_v, { n: "ArrowUpRight" })
      ])
    ]),
    _createElementVNode("main", null, [
      _createElementVNode("header", null, [
        _createVNode(_component_i_v, { n: "Search" }),
        _withDirectives(_createElementVNode("input", {
          type: "search",
          placeholder: "Rechercher une application, un dépôt…",
          "onUpdate:modelValue": $event => ((_ctx.q) = $event),
          "aria-label": "Rechercher"
        }, null, 8 /* PROPS */, ["onUpdate:modelValue"]), [
          [_vModelText, _ctx.q]
        ]),
        _createElementVNode("button", {
          onClick: $event => (_ctx.$refs.cloud.showModal()),
          style: {"font-size":"12px"}
        }, [
          _createVNode(_component_i_v, { n: "Cloud" }),
          _createTextVNode(_toDisplayString(_ctx.status), 1 /* TEXT */)
        ], 8 /* PROPS */, ["onClick"])
      ]),
      _createElementVNode("div", { class: "wrap" }, [
        _createElementVNode("section", null, [
          _createElementVNode("div", null, [
            _createElementVNode("h1", null, _toDisplayString(_ctx.tab?_ctx.tabs[_ctx.tab][0]:'Mes applications'), 1 /* TEXT */),
            _createElementVNode("p", null, _toDisplayString(_ctx.shown.length) + " application" + _toDisplayString(_ctx.shown.length>1?'s':'') + " · " + _toDisplayString(_ctx.shown.filter(a=>a.site).length) + " avec un site", 1 /* TEXT */)
          ]),
          _createElementVNode("button", {
            class: "primary",
            onClick: $event => (_ctx.edit())
          }, [
            _createVNode(_component_i_v, { n: "Plus" }),
            _createTextVNode("Ajouter")
          ], 8 /* PROPS */, ["onClick"])
        ]),
        _createElementVNode("nav", null, [
          _withDirectives(_createElementVNode("select", {
            "onUpdate:modelValue": $event => ((_ctx.sort) = $event),
            "aria-label": "Tri"
          }, [
            _createElementVNode("option", { value: "" }, "Ordre par défaut"),
            _createElementVNode("option", null, "A → Z"),
            _createElementVNode("option", null, "Z → A")
          ], 8 /* PROPS */, ["onUpdate:modelValue"]), [
            [_vModelSelect, _ctx.sort]
          ]),
          (_openBlock(), _createElementBlock(_Fragment, null, _renderList(['LayoutGrid','List'], (n, j) => {
            return _createElementVNode("button", {
              title: j?'Liste':'Grille',
              class: _normalizeClass({chosen:_ctx.list===j}),
              onClick: $event => (_ctx.list=j)
            }, [
              _createVNode(_component_i_v, { n: n }, null, 8 /* PROPS */, ["n"])
            ], 10 /* CLASS, PROPS */, ["title", "onClick"])
          }), 64 /* STABLE_FRAGMENT */))
        ]),
        _createElementVNode("div", {
          class: _normalizeClass(["grid", {list: _ctx.list}])
        }, [
          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.shown, (a) => {
            return (_openBlock(), _createElementBlock("article", {
              key: a.id+"-"+_ctx.generation
            }, [
              _createElementVNode("div", { class: "row" }, [
                _createElementVNode("span", {
                  class: "logo",
                  style: _normalizeStyle({color:a.color,background:a.color+'16'})
                }, [
                  _createVNode(_component_i_v, {
                    n: a.icon
                  }, null, 8 /* PROPS */, ["n"])
                ], 4 /* STYLE */),
                _createElementVNode("div", null, [
                  _createElementVNode("h3", null, _toDisplayString(a.name), 1 /* TEXT */),
                  _createElementVNode("small", null, _toDisplayString(a.type) + _toDisplayString(a.private?' · Privé':''), 1 /* TEXT */)
                ]),
                _createElementVNode("button", {
                  title: "Favori",
                  class: _normalizeClass(["plain", {gold:a.star}]),
                  onClick: $event => {a.star=!a.star;_ctx.save()}
                }, [
                  _createVNode(_component_i_v, { n: "Star" })
                ], 10 /* CLASS, PROPS */, ["onClick"]),
                _createElementVNode("button", {
                  title: "Modifier",
                  class: "plain",
                  onClick: $event => (_ctx.edit(a))
                }, [
                  _createVNode(_component_i_v, { n: "Pencil" })
                ], 8 /* PROPS */, ["onClick"])
              ]),
              _createElementVNode("p", null, _toDisplayString(a.desc), 1 /* TEXT */),
              _createVNode(TaskList,{app:a,onSave:()=>_ctx.save()},8,["app"]),
              _createElementVNode("footer", null, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList([a.repo,a.release||(a.repo?a.repo+'/releases':''),a.site], (url, j) => {
                  return (_openBlock(), _createElementBlock(_Fragment, null, [
                    url
                      ? (_openBlock(), _createElementBlock("a", {
                          key: 0,
                          href: url,
                          target: "_blank",
                          rel: "noopener noreferrer"
                        }, [
                          _createVNode(_component_i_v, {
                            n: ['Github','Tag','ArrowUpRight'][j]
                          }, null, 8 /* PROPS */, ["n"]),
                          _createTextVNode(_toDisplayString(['Dépôt','Releases','Site'][j]), 1 /* TEXT */)
                        ], 8 /* PROPS */, ["href"]))
                      : (_openBlock(), _createElementBlock("button", {
                          key: 1,
                          onClick: $event => (_ctx.edit(a))
                        }, "+ " + _toDisplayString(['Dépôt','Releases','Site'][j]), 9 /* TEXT, PROPS */, ["onClick"]))
                  ], 64 /* STABLE_FRAGMENT */))
                }), 256 /* UNKEYED_FRAGMENT */))
              ])
            ]))
          }), 128 /* KEYED_FRAGMENT */))
        ], 2 /* CLASS */),
        (!_ctx.shown.length)
          ? (_openBlock(), _createElementBlock("p", { key: 0 }, [
              _createTextVNode("Aucune application à afficher. "),
              _createElementVNode("button", {
                onClick: $event => {_ctx.tab=0;_ctx.q=''}
              }, "Tout afficher", 8 /* PROPS */, ["onClick"])
            ]))
          : _createCommentVNode("v-if", true)
      ])
    ]),
    _createElementVNode("dialog", { ref: "cloud" }, [
      _createElementVNode("form", {
        onSubmit: _withModifiers(_ctx.connect, ["prevent"])
      }, [
        _createElementVNode("h2", null, "Synchronisation"),
        _createElementVNode("p", null, [
          _createTextVNode(_toDisplayString(_ctx.status) + " · " + _toDisplayString(_ctx.dirty?'Modifications locales':'Copie locale'), 1 /* TEXT */),
          _createElementVNode("br"),
          _createTextVNode("Dernier échange réussi " + _toDisplayString(_ctx.last||'—'), 1 /* TEXT */)
        ]),
        _createVNode(SyncFields,{config:_ctx.config,key:_ctx.config?"saved":"new"},8,["config"]),
        _createElementVNode("button", {
          class: "primary",
          disabled: _ctx.busy
        }, "Connecter et synchroniser", 8 /* PROPS */, ["disabled"]),
        _createElementVNode("button", {
          type: "button",
          onClick: _ctx.backup
        }, "Exporter la copie locale en JSON", 8 /* PROPS */, ["onClick"]),
        _createElementVNode("input", {
          hidden: "",
          type: "file",
          accept: ".json",
          ref: "file",
          onChange: _ctx.restore
        }, null, 40 /* PROPS, NEED_HYDRATION */, ["onChange"]),
        _createElementVNode("button", {
          type: "button",
          disabled: _ctx.busy,
          onClick: $event => (_ctx.$refs.file.click())
        }, "Importer un catalogue JSON", 8 /* PROPS */, ["disabled", "onClick"]),
        (_ctx.config)
          ? (_openBlock(), _createElementBlock("button", {
              key: 0,
              type: "button",
              disabled: _ctx.busy,
              onClick: _ctx.disconnect
            }, "Déconnecter cet appareil", 8 /* PROPS */, ["disabled", "onClick"]))
          : _createCommentVNode("v-if", true),
        _createElementVNode("button", {
          type: "button",
          onClick: $event => (_ctx.$refs.cloud.close())
        }, "Fermer", 8 /* PROPS */, ["onClick"])
      ], 40 /* PROPS, NEED_HYDRATION */, ["onSubmit"])
    ], 512 /* NEED_PATCH */),
    _createElementVNode("dialog", { ref: "modal" }, [
      (_ctx.draft)
        ? (_openBlock(), _createElementBlock("form", {
            key: 0,
            onSubmit: _withModifiers(_ctx.submit, ["prevent"])
          }, [
            _createElementVNode("h2", null, _toDisplayString(_ctx.draft.id?'Modifier':'Ajouter une application'), 1 /* TEXT */),
            _createElementVNode("label", null, [
              _createTextVNode("Nom"),
              _withDirectives(_createElementVNode("input", {
                required: "",
                pattern: ".*\\S.*",
                "onUpdate:modelValue": $event => ((_ctx.draft.name) = $event)
              }, null, 8 /* PROPS */, ["onUpdate:modelValue"]), [
                [
                  _vModelText,
                  _ctx.draft.name,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            _createElementVNode("label", null, [
              _createTextVNode("Catégorie"),
              _withDirectives(_createElementVNode("select", {
                "onUpdate:modelValue": $event => ((_ctx.draft.type) = $event)
              }, [
                (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.tabs.slice(3), (t) => {
                  return (_openBlock(), _createElementBlock("option", null, _toDisplayString(t[0]), 1 /* TEXT */))
                }), 256 /* UNKEYED_FRAGMENT */))
              ], 8 /* PROPS */, ["onUpdate:modelValue"]), [
                [_vModelSelect, _ctx.draft.type]
              ])
            ]),
            _createElementVNode("label", null, [
              _createTextVNode("Description"),
              _withDirectives(_createElementVNode("input", {
                "onUpdate:modelValue": $event => ((_ctx.draft.desc) = $event)
              }, null, 8 /* PROPS */, ["onUpdate:modelValue"]), [
                [_vModelText, _ctx.draft.desc]
              ])
            ]),
            (_openBlock(), _createElementBlock(_Fragment, null, _renderList({repo:'Dépôt GitHub',release:'Releases · automatique si vide',site:'Site en ligne'}, (title, k) => {
              return _createElementVNode("label", null, [
                _createTextVNode(_toDisplayString(title), 1 /* TEXT */),
                _withDirectives(_createElementVNode("input", {
                  type: "url",
                  pattern: "https?://.+",
                  placeholder: "https://",
                  "onUpdate:modelValue": $event => ((_ctx.draft[k]) = $event)
                }, null, 8 /* PROPS */, ["onUpdate:modelValue"]), [
                  [
                    _vModelText,
                    _ctx.draft[k],
                    void 0,
                    { trim: true }
                  ]
                ])
              ])
            }), 64 /* STABLE_FRAGMENT */)),
            _createElementVNode("footer", null, [
              (_ctx.draft.id)
                ? (_openBlock(), _createElementBlock("button", {
                    key: 0,
                    type: "button",
                    onClick: _ctx.remove
                  }, "Retirer", 8 /* PROPS */, ["onClick"]))
                : _createCommentVNode("v-if", true),
              _createElementVNode("button", {
                type: "button",
                onClick: $event => (_ctx.$refs.modal.close())
              }, "Annuler", 8 /* PROPS */, ["onClick"]),
              _createElementVNode("button", { class: "primary" }, "Enregistrer")
            ])
          ], 40 /* PROPS, NEED_HYDRATION */, ["onSubmit"]))
        : _createCommentVNode("v-if", true)
    ], 512 /* NEED_PATCH */)
  ], 64 /* STABLE_FRAGMENT */))
}})();
const seed=[
['DashKit Mobile','Mobile','Smartphone','#009c83','Création et consultation des kits sur mobile.','DashKitMobile','https://dashkitmobile.netlify.app'],
['DashCAD','Outils','DraftingCompass','#3869db','Dessin de plans 2D et implantation des équipements de sécurité.','DashCad'],
['DashTechBook','Outils','BookOpen','#d77a14','Cahier technique et schémas de raccordement des installations.','DashTechBook'],
['DashKits','Web','Boxes','#8352d7','Gestion des équipements et chiffrage des kits en FCFA.','DashKits'],
['Iman Leveling','Jeux','Gamepad2','#cf5087','Jeu éducatif avec exploration, dialogues et quêtes.','Iman-Leveling-Mobile2'],
['Tyto Services','Web','ShieldCheck','#119069','Présentation des services de sécurité et demandes de devis.','tyto-Services'],
['Bubo Spents','Web','Wallet','#008e91','Suivi des dépenses et tableau de bord financier.'],
['DashTools','Outils','Wrench','#62728a','Outils de gestion des caméras et des installations.'],
['Dash3','Web','Briefcase','#6957da','Gestion des clients, projets, devis et factures.'],
['DashNotesMobile','Mobile','Notebook','#be6539','Prise de notes sur mobile.'],
['DashMedias','Mobile','Images','#376fba','Gestion des médias.'],
['Dash4Mobile','Mobile','Smartphone','#109781','Application mobile NativePHP.'],
['Dash3MobileIonic','Mobile','Smartphone','#4263cd','Accès mobile aux clients et projets de Dash3.']
].map(([name,type,icon,color,desc,r,site],id)=>({id:id+(id>=6?2:1),name,type,icon,color,desc,repo:r?'https://github.com/desmond8500/'+r:'',site,private:false}))
let apps=structuredClone(seed);try{apps=JSON.parse(localStorage.dashhub1)||apps}catch{}
let saved={}
try{saved=JSON.parse(localStorage.hub2||'{}');if(saved.apps)apps=saved.apps}catch{}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
Vue.createApp({render,mounted(){this.sync();setInterval(()=>this.sync(),30000);window.addEventListener('online',()=>{this.sync();setTimeout(()=>this.sync(),10500)});window.addEventListener('focus',()=>this.sync());window.addEventListener('storage',e=>{if(e.key==='hub2'){this.stale=true;this.status='Onglet à recharger'}})},data:()=>({apps,generation:0,stale:false,config:saved.config,mode:saved.config?(saved.config.mode||'node'):'kinto',user:saved.config?.user||'',base:saved.base||null,url:saved.config?.url||'',token:saved.config?.token||'',busy:false,dirty:saved.dirty??!same(apps,seed),rev:saved.rev||null,last:saved.last,status:'Local',q:'',tab:0,list:0,sort:'',draft:null,tabs:[['Applications','LayoutGrid'],['Favoris','Star'],['Sites en ligne','Globe'],['Web','Monitor'],['Mobile','Smartphone'],['Outils','Wrench'],['Jeux','Gamepad2']]}),
computed:{shown(){let rows=this.apps.filter(a=>this.match(a,this.tab)&&[a.name,a.repo,a.desc,a.type,...(a.tasks||[]).map(t=>t.text)].join(' ').toLowerCase().includes(this.q.trim().toLowerCase()));return this.sort?rows.sort((a,b)=>a.name.localeCompare(b.name,'fr')*(this.sort.startsWith('A')?1:-1)):rows}},
methods:{
async restore(e){
 const f=e.target.files[0];if(!f)return;e.target.value=''
 try{
 const rows=JSON.parse(await f.text());validate(rows)
 if(confirm('Remplacer le catalogue par '+rows.length+' fiches ? La synchronisation transmettra cette modification au serveur connecté.')){
 this.generation++;this.apps=rows;this.tab=0;this.q='';this.save();this.$refs.cloud.close()
 }
 }catch{alert('Fichier invalide. Utilise un export JSON DashHub.')}
},match(a,j){return !j|| (j===1?a.star:j===2?a.site:a.type===this.tabs[j][0])},persist(){
try{if(this.stale)throw Error();const {apps,config,dirty,rev,last,base}=this;localStorage.hub2=JSON.stringify({apps,config,dirty,rev,last,base});return true}catch{this.status='Non enregistré · exporter';return false}},
save(){this.dirty=true;if(this.persist())this.sync()},
backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(this.apps,null,2)],{type:'application/json'}));a.download='DashHub.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)},
disconnect(){this.base=null;this.config=null;this.token='';this.rev=null;this.last=null;this.dirty=true;this.status='Local';this.persist()},
connect(event){
const {mode,url:address,user:login,token}=Object.fromEntries(new FormData(event.target))
let u=new URL(address);if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))return alert('Adresse HTTPS requise')
if(u.username||u.password||u.search||u.hash)return alert('Adresse sans identifiants, paramètres ni fragment requise.')
const k=mode==='kinto',user=k?login.trim():''
if(k&&(!user||user.includes(':')))return alert('Identifiant Kinto invalide.')
const url=k?u.origin+(u.pathname.replace(/\/+$/,'')||'/v1'):u.origin
if(this.config?.url!==url||(this.config?.user||'')!==user||(this.config?.mode||'node')!==mode){
 this.base=null;this.rev=null;this.last=null;this.dirty=this.dirty||!same(this.apps,seed)
}
this.config={mode,url,user,token};if(this.persist())this.sync(true)},
async sync(manual=false){
if(!this.config||this.busy||this.stale||document.querySelector(".taskbox dialog[open]")&&!this.dirty||(!manual&&this.status==='Conflit'))return
this.busy=true;this.status='Synchronisation…'
const k=this.config.mode==="kinto"
const call=async(body)=>{if(k)return kintoRequest(this.config,body);let r=await fetch(this.config.url+'/sync',{method:body?'POST':'GET',body,redirect:'error',headers:{Authorization:'Bearer '+this.config.token},signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error(String(r.status));return r.json()}
try{
let remote=await call()
if(this.stale)return
if(remote.apps!==null)validate(remote.apps)
if(k&&this.dirty&&this.base&&remote.apps&&remote.rev!==this.rev){
 const merged=mergeCatalog(this.base,this.apps,remote.apps)
 if(merged){this.generation++;this.apps=merged;this.rev=remote.rev;this.base=structuredClone(remote.apps);this.persist()}
}
if(remote.apps===null&&k&&this.rev!==null)throw Error('missing')
if(remote.apps===null)this.dirty=true
else if(same(remote.apps,this.apps))this.dirty=false
else if(remote.rev!==this.rev){
if(this.dirty){
this.status='Conflit'
if(!manual)return
if(confirm('Les deux copies diffèrent. Télécharger une sauvegarde locale et charger la version en ligne ?'))this.backup()
else if(confirm('Remplacer la version en ligne par cette copie locale ? Annuler conserve les deux copies séparées.'))remote.keep=true
else return
}
if(!remote.keep){this.generation++;this.apps=remote.apps;this.dirty=false}
}
if(this.dirty){
const snapshot=JSON.stringify(this.apps)
remote=await call(JSON.stringify({apps:this.apps,rev:remote.rev}))
this.dirty=snapshot!==JSON.stringify(this.apps)
}
if(k)this.base=JSON.parse(JSON.stringify(remote.apps));this.rev=remote.rev;this.last=new Date().toLocaleString('fr-FR');this.status=this.dirty?'En attente':'Synchronisé';this.persist()
}catch(e){this.status=({'401':'Identifiants refusés','403':'Accès refusé','404':'Collection introuvable','412':'Conflit','missing':'Catalogue distant supprimé','invalid':'Réponse Kinto invalide','409':'Conflit','413':'Catalogue trop grand'})[e.message]||'Serveur inaccessible'}
finally{this.busy=false}
},edit(a){this.draft=a?{...a}:{type:this.tab>=3?this.tabs[this.tab][0]:'Web',icon:'AppWindow',color:'#5853ca'};this.$refs.modal.showModal()},submit(){let a=this.draft;a.repo=(a.repo||'').replace(/\/+$/,'').replace(/\.git$/,'');if(a.id)Object.assign(this.apps.find(x=>x.id===a.id),a);else{this.apps.unshift({...a,id:Date.now()});this.tab=0;this.q=''}this.save();this.$refs.modal.close()},remove(){if(confirm('Retirer cette fiche de DashHub ?')){this.apps=this.apps.filter(a=>a.id!==this.draft.id);this.save();this.$refs.modal.close()}}}
}).component('i-v',{props:['n'],render(){return Vue.h('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round'},(lucide.icons[this.n]||lucide.icons.Box)[2].map(([tag,attrs])=>Vue.h(tag,attrs)))}}).mount('#app')
