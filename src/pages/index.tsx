import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <header className={clsx('hero hero--primary custom-banner', styles.heroBanner)}>
      <div className="container custom">

        <img
          src="/img/fiscal-logo.png"
          alt="Fiscal API Logo"
          className={styles.logo}
          style={{ width: '200px', opacity: 0.85 }}
        />

        <Heading as="h1" className="hero__title">
           Fiscal API
        </Heading>

        <p className="hero__subtitle">
          Billing Squad • Fiserv
        </p>

        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro"
          >
            Start Documentation 🚀
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title="Fiscal API"
      description="Fiscal API documentation - Billing Squad"
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
