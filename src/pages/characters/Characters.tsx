import type { ICharacterResponse } from '@entities'
import { useQuery } from '@shared/api'

import { LogoImg } from '@assets'
import { EmptyState, Loader } from '@components'
import { CharacterCard, FilterPanel } from '@widgets'

import classes from './Characters.module.scss'

const Characters = () => {
  const { data, loading } = useQuery<ICharacterResponse>('/character', {
    page: 1
  })

  return (
    <div className={classes.page}>
      <div className={classes.logo_wrapper}>
        <img
          src={LogoImg}
          alt='logo'
        />
      </div>
      <FilterPanel />
      {loading && <Loader text='Loading...' />}
      <div className={classes.items_wrapper}>
        {data?.results.map((item) => (
          <CharacterCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
      {!data && <EmptyState />}
    </div>
  )
}

export default Characters
