import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Começar a usar
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            style={{marginLeft: '1rem'}}
            to="https://github.com/erierierika-py/Gestao_de_despesas_pessoais">
            Ver no GitHub
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Gestor de Despesas Pessoais"
      description="Aplicação de consola em Python para gerir despesas, rendimentos e poupança.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <section className="container padding-vert--lg text--center">
          <Heading as="h2">Tudo na consola</Heading>
          <p>Sem janelas nem browser: só escreves o número da opção.</p>
          <img
            src="img/menu-consola.png"
            alt="Menu principal da aplicação na consola"
            style={{maxWidth: '100%', borderRadius: '8px'}}
          />
        </section>
      </main>
    </Layout>
  );
}
