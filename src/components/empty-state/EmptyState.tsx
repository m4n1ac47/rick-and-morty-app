import classes from './EmptyState.module.css'

interface IEmptyStateProps {
  title?: string
  text?: string
}

export const EmptyState = ({
  title = 'Ничего не найдено',
  text = 'Попробуйте изменить поисковый запрос или сбросить фильтры.'
}: IEmptyStateProps) => {
  return (
    <div className={classes.wrapper}>
      <h3 className={classes.title}>🔍 {title}</h3>
      <p className={classes.text}>🛸 {text}</p>
    </div>
  )
}
