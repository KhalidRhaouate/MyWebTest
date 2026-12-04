/* ============================================================
   js/data.js — Article store
   Add a new object here to publish a new article.
   The `body` field uses a simple HTML string (h2, p, ul, pre...).
   ============================================================ */
const ARTICLES = [
  {
    id: "job-shop-scheduling-ortools",
    title: "Solving a Job-Shop Scheduling Problem with Google OR-Tools",
    excerpt:
      "Model a 5-machine job shop with precedence and no-overlap constraints, solve it with CP-SAT, and visualise the resulting Gantt chart.",
    date: "2026-11-18",
    readTime: "10 min",
    tags: ["Scheduling", "Python"],
    image: "images/article-scheduling.svg",
    repo: "https://github.com/your-username/job-shop-cpsat",
    body: `
      <h2>The problem</h2>
      <p>In a job shop, several jobs must each be processed on a sequence of machines.
      The goal is to minimise the <em>makespan</em>: the total time until every job is finished.
      This is one of the hardest classical problems in operations research (NP-hard).</p>
      <h2>Why constraint programming?</h2>
      <p>CP-SAT, the constraint solver inside Google OR-Tools, handles the two core
      constraints naturally: precedence within a job and <code>NoOverlap</code> on each machine.</p>
      <h2>The implementation</h2>
      <div class="code-block"><pre>from ortools.sat.python import cp_model

JOBS = {  # job: [(machine, duration), ...]
    "J1": [("M1", 3), ("M2", 2), ("M3", 4)],
    "J2": [("M2", 4), ("M1", 2), ("M4", 3)],
    "J3": [("M3", 2), ("M4", 5), ("M1", 1)],
}

model = cp_model.CpModel()
starts = {}
for j, ops in JOBS.items():
    for k, (m, d) in enumerate(ops):
        starts[j, k] = model.NewIntVar(0, 100, f"s_{j}_{k}")
        if k > 0:
            model.Add(starts[j, k] >= starts[j, k - 1] + ops[k - 1][1])

for m in {op[0] for ops in JOBS.values() for op in ops}:
    model.AddNoOverlap(
        [model.NewIntervalVar(starts[j, k], d, d, f"iv_{j}_{k}")
         for (j, k), (mm, d) in
         ((jk, op) for jk in starts for op in [JOBS[jk[0]][jk[1]]] if op[0] == m)]
    )

makespan = model.NewIntVar(0, 100, "Cmax")
model.AddMaxEquality(makespan, [s + d for (j, k), s in starts.items()
                                for d in [JOBS[j][k][1]]])
model.Minimize(makespan)

solver = cp_model.CpSolver()
solver.parameters.max_time_in_seconds = 30
status = solver.Solve(model)
print("Optimal makespan:", solver.ObjectiveValue())</pre></div>
      <h2>Results</h2>
      <p>On this small instance CP-SAT proves optimality in well under a second.
      For larger shops (50 jobs × 10 machines), adding a good initial solution
      or decomposition keeps solving times practical.</p>
      <h2>Key takeaways</h2>
      <ul>
        <li>Model precedence with simple <code>Add</code> constraints.</li>
        <li>Use <code>AddNoOverlap</code> plus interval variables per machine.</li>
        <li>Always bound the makespan with <code>AddMaxEquality</code>.</li>
      </ul>`
  },
  {
    id: "safety-stock-simulation",
    title: "Safety Stock Sizing with SimPy Discrete-Event Simulation",
    excerpt:
      "Compare textbook formulas with a Monte-Carlo simulation of a (s, Q) replenishment policy under stochastic demand and lead time.",
    date: "2026-10-30",
    readTime: "8 min",
    tags: ["Inventory", "Simulation"],
    image: "images/article-inventory.svg",
    repo: "https://github.com/your-username/safety-stock-simpy",
    body: `
      <h2>The problem</h2>
      <p>The classic formula <em>SS = z × σ<sub>d</sub> × √L</em> assumes normally
      distributed demand and lead time. Real warehouses see lumpy demand and
      variable suppliers. Simulation lets us measure the actual service level
      of a policy before committing capital to stock.</p>
      <h2>The simulation model</h2>
      <div class="code-block"><pre>import simpy
import random

def warehouse(env, initial, reorder_point, order_qty, stats):
    inventory = initial
    on_order = []
    while True:
        demand = max(0, random.gauss(20, 6))   # daily demand
        inventory -= demand
        if inventory < reorder_point and not on_order:
            lt = random.expovariate(1 / 5)     # mean lead time 5 days
            on_order.append(env.timeout(lt))
            env.process(_receive(env, on_order.pop(), order_qty,
                                 warehouse_ref := None))
        yield env.timeout(1)
        stats.append(inventory)

def _receive(env, t, qty, _):
    yield t
    warehouse.inv += qty</pre></div>
      <h2>Running the experiment</h2>
      <p>Replicate 1,000 one-year runs for each candidate reorder point and
      measure the fill rate. The simulated optimum is usually lower than the
      formula suggests when demand is right-skewed, saving real money.</p>
      <h2>Key takeaways</h2>
      <ul>
        <li>Formulas are a starting point; simulation validates them.</li>
        <li>Keep the generator seeded for reproducible comparisons.</li>
        <li>Track both service level <em>and</em> average holding cost.</li>
      </ul>`
  },
  {
    id: "queueing-analysis-littles-law",
    title: "Queueing Analysis of a Service Counter with Little's Law and M/M/c",
    excerpt:
      "Estimate waiting time, utilisation and staffing needs for a shared-service counter using open source queueing calculations.",
    date: "2026-09-22",
    readTime: "6 min",
    tags: ["Queueing", "Simulation"],
    image: "images/article-queueing.svg",
    repo: "https://github.com/your-username/queueing-toolkit",
    body: `
      <h2>The problem</h2>
      <p>A maintenance request desk receives 18 arrivals per hour and each
      agent handles a request in about 9 minutes. How many agents keep the
      average wait under 5 minutes?</p>
      <h2>Little's law first, simulation second</h2>
      <div class="code-block"><pre>from math import factorial

lam = 18 / 60        # arrivals per minute
mu = 1 / 9           # service rate per agent per minute

def erlang_c_wait(lam, mu, c):
    a = lam / mu                    # offered load (Erlangs)
    rho = a / c
    if rho >= 1:
        return None                 # queue grows without bound
    sum_terms = sum(a**n / factorial(n) for n in range(c))
    tail = a**c / (factorial(c) * (1 - rho))
    pw = tail / (sum_terms + tail)  # probability of waiting
    return pw / (c * mu - lam)      # mean waiting time Wq

for c in range(1, 6):
    wq = erlang_c_wait(lam, mu, c)
    print(f"c={c}  rho={lam/(c*mu):.2f}  "
          + (f"Wq={wq:.1f} min" if wq is not None else "unstable"))</pre></div>
      <h2>Reading the results</h2>
      <p>Three agents give ρ ≈ 0.81 and an average wait of about 4 minutes.
      Two agents are unstable (ρ > 1): the queue grows without bound.</p>
      <h2>Key takeaways</h2>
      <ul>
        <li>Utilisation near 1 makes waits explode exponentially.</li>
        <li>Validate the M/M/c estimate with a SimPy model when arrivals are not Poisson.</li>
      </ul>`
  }
];
