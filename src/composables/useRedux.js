import { inject, ref, watch, onUnmounted } from 'vue'
import store from '../store'

export function useRedux() {
  const storeInstance = inject('store', store)
  
  const getState = () => storeInstance.getState()
  
  const dispatch = (action) => {
    return storeInstance.dispatch(action)
  }
  
  return {
    store: storeInstance,
    getState,
    dispatch
  }
}

export function useSelector(selector) {
  const { store } = useRedux()
  const state = ref(selector(store.getState()))
  
  const unsubscribe = store.subscribe(() => {
    state.value = selector(store.getState())
  })
  
  onUnmounted(() => {
    unsubscribe()
  })
  
  return state
}
