import AppMatch from './pages/AppMatch.vue'
import AppStats from './pages/AppStats.vue'
import AppHome from './pages/AppHome.vue'
import AppTable from './pages/AppTable.vue'
import AppFormulario from './pages/AppFormulario.vue'

export const routes = [
    {path:'/', component:AppHome},
    {path:'/matchs', component:AppMatch},
    {path:'/stats', component:AppStats},
    {path:'/table', component:AppTable},
    {path:'/formulario', component:AppFormulario}
]