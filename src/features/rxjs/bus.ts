import { BehaviorSubject } from 'rxjs'

export const siblingMessage$ = new BehaviorSubject<string>(
  'Mensaje inicial desde BehaviorSubject',
)
