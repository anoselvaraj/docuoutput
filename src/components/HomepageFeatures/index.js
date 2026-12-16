import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Secure by Design',
    image: '/img/secure by design.png',
    description: (
      <>
        Protect organizational resources through controlled access and authentication.
      </>
    ),
  },
  {
    title: 'Focus on What Matters',
    image: '/img/foucs on what matters.png',
    description: (
      <>
        Everything you need to request, track, and review application access in one place.
      </>
    ),
  },
  {
    title: 'Powered by React',
    image: '/img/powered by react.png',
    description: (
      <>
        A modern, responsive experience designed for seamless navigation and accessibility.
      </>
    ),
  },
];

function Feature({image, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <img
          src={image}
          className={styles.featureSvg}
          alt={title}
        />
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