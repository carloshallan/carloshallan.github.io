<template>
  <Section id="writer" class="writerAbout" color="dark">
    <div class="row">
      <div class="column photo">
        <div class="shelf">
          <Book3D
            v-for="book in books"
            :key="book.id"
            :cover="`/writer/book3d/${book.id}-capa.webp`"
            :spine="`/writer/book3d/${book.id}-lombada.webp`"
            :back-cover="`/writer/book3d/${book.id}-contra-capa.webp`"
            :alt="$t('writer.books.coverAlt', { title: book.title })"
            :style="{
              '--book-depth': `calc(var(--book-height) * ${book.depth})`
            }"
          />
        </div>
      </div>
      <div class="column">
        <h1>
          {{ $t('writer.about.title') }}
          <span class="green">C.H. Blacksmith?</span>
        </h1>
        <p>{{ $t('writer.about.paragraph1') }}</p>
        <p>{{ $t('writer.about.paragraph2') }}</p>
        <p>
          {{ $t('writer.about.momoBefore') }}
          <router-link to="/work/momo" class="link">Momo</router-link>
          {{ $t('writer.about.momoAfter') }}
        </p>
        <ul class="stats">
          <li v-for="stat in stats" :key="stat">
            <strong>{{ $t(`writer.stats.${stat}.value`) }}</strong>
            <span>{{ $t(`writer.stats.${stat}.label`) }}</span>
          </li>
        </ul>
      </div>
    </div>
  </Section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Section from '@/layouts/SectionLayout.vue'
import Book3D from '@/components/Book3D.vue'

export default defineComponent({
  name: 'WriterAbout',
  components: { Section, Book3D },
  data: () => ({
    stats: ['donated', 'years', 'written', 'books'],
    // Do fundo para a frente: o último cobre os outros. depth é a grossura da
    // lombada em relação à altura
    books: [
      { id: 'milagre', title: 'A Filha de um Milagre', depth: 0.094 },
      { id: 'fabrica', title: 'A Fábrica de Verdades', depth: 0.077 },
      { id: 'prometheus', title: 'Prometheus e não Cumpreus', depth: 0.075 },
      { id: 'esperar', title: 'Por Quem Vale a Pena Esperar', depth: 0.07 },
      { id: 'trombeta', title: 'Ao Som da Trombeta', depth: 0.118 },
      {
        id: 'retaliacao',
        title: 'O Andarilho Clemente: Retaliação',
        depth: 0.115
      },
      { id: 'andarilho', title: 'O Andarilho Clemente', depth: 0.115 }
    ]
  })
})
</script>

<style lang="stylus" scoped>
@import '../../../styles/default'

h1
  padding-bottom 25px

.row
  padding-left 120px

.photo
  flex 0 0 44%
  container-type inline-size

// Os livros ficam lado a lado, cada um cobrindo parte do anterior. A altura
// acompanha a largura da coluna para que todos sempre caibam
.shelf
  --shelf-max 400px
  display flex
  justify-content center

  .book3d
    // unquote: o min() tem de chegar ao navegador, sem o Stylus resolvê-lo
    --book-height unquote('min(var(--shelf-max), 47cqw)')
    position relative

    & + .book3d
      margin-left calc(var(--book-height) * -0.48)

    // Só o livro virado vem para a frente, para a contracapa ficar legível
    &[aria-pressed='true']
      z-index 1

    // Quem sobe é o livro, não o botão: a área do mouse fica parada e o livro
    // não treme quando o cursor está na borda de baixo
    :deep(.book)
      transition transform 1s ease, translate 0.3s ease

    &:hover :deep(.book)
      translate 0 -10px

.column:first-child
  align-self center

.link
  text-decoration underline
  text-underline-offset 4px

.stats
  list-style none
  display grid
  grid-template-columns repeat(4, 1fr)
  gap 24px
  padding 30px 0 0

  li
    display flex
    flex-direction column
    gap 4px
    border-top 2px solid currentColor
    padding-top 12px

  strong
    font-size 40px
    line-height 1

  span
    font-size 16px
    opacity 0.8

@media screen and ({ScreenCondition}: ScreenConditionValue)
  .row
    padding-left 10%

  .photo
    flex none
    width 100%

  .shelf
    --shelf-max 320px

  .stats
    grid-template-columns repeat(2, 1fr)

@media screen and ({ScreenCondition}: ScreenConditionMobilePortrait)
  h1
    text-align center

@media (prefers-reduced-motion: reduce)
  .shelf .book3d :deep(.book)
    transition none
</style>
