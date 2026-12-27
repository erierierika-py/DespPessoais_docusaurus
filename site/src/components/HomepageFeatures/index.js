import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    icon: '💸',
    title: 'Despesas e rendimentos',
    description: (
      <>
        Regista, consulta, edita e remove despesas e rendimentos, com
        validação dos dados e confirmação antes de apagar.
      </>
    ),
  },
  {
    icon: '📊',
    title: 'Saldo e histórico',
    description: (
      <>
        Vê o saldo por mês, o histórico mês a mês e define um limite de
        gastos mensal com aviso quando o dinheiro está a acabar.
      </>
    ),
  },
  {
    icon: '🔎',
    title: 'Pesquisa e categorias',
    description: (
      <>
        Pesquisa por descrição, filtra por categoria e descobre onde
        gastas mais, com valores e percentagens.
      </>
    ),
  },
  {
    icon: '🎯',
    title: 'Poupança e subscrições',
    description: (
      <>
        Define um objetivo de poupança, acompanha o progresso e controla
        os pagamentos regulares (Netflix, ginásio...).
      </>
    ),
  },
  {
    icon: '🔐',
    title: 'Segurança e backups',
    description: (
      <>
        Acesso protegido por palavra-passe (guardada com hash e salt) e
        cópias de segurança que podes restaurar quando quiseres.
      </>
    ),
  },
  {
    icon: '🧪',
    title: 'Código testado e documentado',
    description: (
      <>
        Testes unitários, documentação gerada com Sphinx e um histórico
        Git organizado em ramos e Pull Requests.
      </>
    ),
  },
];

function Feature({icon, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center" style={{fontSize: '3.5rem'}}>
        {icon}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
