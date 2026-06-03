<script setup lang="ts">
import UiButton from './components/UiButton.vue'
import UiInput from './components/UiInput.vue'
import UiSelect from './components/UiSelect.vue'
import UiCard from './components/UiCard.vue'
import EmptyState from './components/EmptyState.vue'
import MetricTile from './components/MetricTile.vue'
import Toolbar from './components/Toolbar.vue'
import ResponsiveGrid from './components/ResponsiveGrid.vue'

const planOptions = [
  { label: 'Growth plan', value: 'growth' },
  { label: 'Scale plan', value: 'scale' },
  { label: 'Enterprise', value: 'enterprise' },
]

const metrics = [
  { label: 'Revenue', value: '$128.4K', trend: '+12.8%', tone: 'positive' },
  { label: 'Activation', value: '71.2%', trend: '+4.1%', tone: 'positive' },
  { label: 'Failed jobs', value: '18', trend: '-6', tone: 'neutral' },
] as const

const rows = [
  { company: 'Northstar Labs', status: 'Active', volume: '$42.8K', risk: 'Low' },
  { company: 'Bogota Studio', status: 'Review', volume: '$18.2K', risk: 'Medium' },
  { company: 'Prisma Works', status: 'Active', volume: '$31.9K', risk: 'Low' },
]
</script>

<template>
  <main class="shell">
    <section class="hero-section">
      <div class="hero-copy">
        <span class="eyebrow">Vue 3 component starter</span>
        <h1>Polished SaaS components with a Stripe-inspired finish.</h1>
        <p>
          A compact starter kit for dashboards, billing tools, product ops, and internal
          workflows. It uses Vue 3, TypeScript, CSS variables, responsive layouts, and
          production-minded interaction states.
        </p>
        <div class="hero-actions">
          <UiButton label="View components" />
          <UiButton label="Read docs" variant="secondary" />
        </div>
      </div>

      <div class="hero-panel" aria-label="Example revenue dashboard">
        <div class="orb orb-one"></div>
        <div class="orb orb-two"></div>
        <UiCard title="Revenue operations" subtitle="Live dashboard preview">
          <ResponsiveGrid min="150px">
            <MetricTile
              v-for="metric in metrics"
              :key="metric.label"
              :label="metric.label"
              :value="metric.value"
              :trend="metric.trend"
              :tone="metric.tone"
            />
          </ResponsiveGrid>
          <div class="chart-card">
            <div class="chart-bars" aria-hidden="true">
              <span style="--height: 38%"></span>
              <span style="--height: 62%"></span>
              <span style="--height: 48%"></span>
              <span style="--height: 77%"></span>
              <span style="--height: 68%"></span>
              <span style="--height: 92%"></span>
            </div>
            <div>
              <strong>Conversion lift</strong>
              <p>Segmented onboarding and clearer billing states.</p>
            </div>
          </div>
        </UiCard>
      </div>
    </section>

    <section class="component-section" id="components">
      <div class="section-heading">
        <span class="eyebrow">Included components</span>
        <h2>Small surface area, practical defaults.</h2>
      </div>

      <Toolbar
        title="Customers"
        description="Filter, inspect, and act on operational records."
      >
        <template #actions>
          <UiInput label="Search" placeholder="Find customer" />
          <UiSelect label="Plan" :options="planOptions" />
          <UiButton label="Export" variant="secondary" />
        </template>
      </Toolbar>

      <div class="data-card">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Status</th>
              <th>Volume</th>
              <th>Risk</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.company">
              <td>{{ row.company }}</td>
              <td><span class="status">{{ row.status }}</span></td>
              <td>{{ row.volume }}</td>
              <td>{{ row.risk }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ResponsiveGrid min="240px">
        <UiCard title="Button" subtitle="Primary and secondary actions">
          <div class="cluster">
            <UiButton label="Continue" />
            <UiButton label="Cancel" variant="secondary" />
          </div>
        </UiCard>
        <UiCard title="Inputs" subtitle="Labels, focus states, and helper copy">
          <UiInput label="Workspace URL" placeholder="example.com" helper="Use the verified production domain." />
        </UiCard>
        <UiCard title="Empty state" subtitle="Useful defaults for missing data">
          <EmptyState
            title="No segments yet"
            description="Create a customer segment to start tracking retention and expansion patterns."
            action-label="Create segment"
          />
        </UiCard>
      </ResponsiveGrid>
    </section>
  </main>
</template>
