// 权限控制
import { getProfileAPI } from './apis/user'
import router from './router'
import { useUserStore } from './stores/user'
import { getLocalToken } from './utils/auth'

const WHITE_LIST = ['/login', '/404']
router.beforeEach(async (to, from, next) => {
  const token = getLocalToken()
  // 有token
  if (token) {
    next()
    const store = useUserStore()
    if(!store.profile.id){
      const res = await getProfileAPI()
      store.setProfile(res.data)
      console.log(res)
    }
  } else {
    // 没有token
    if (WHITE_LIST.includes(to.path)) {
      next()
    } else {
      next('/login')
    }
  }
})
