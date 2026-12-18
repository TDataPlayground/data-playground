LESSONS.push({
  id: 'fd-3-2',
  track: 'foundations',
  lang: 'thinking',
  tables: [],
  title: '3.2 How data is structured: tables, keys, and “what does one row stand for?”',
  intro: `It is Friday of your fourth week at TradeFlow. A message has come in from Marketing, and Amina reads it out: the revenue total they were given looks far too big. Finance says TradeFlow’s payments add up to <b>1,581,981,450.50</b>. The figure Marketing received is <b>4,283,391,877.84</b>, almost three times larger. Amina turns to you and to Chidi, the data engineer, and says: <i>“Somebody joined two tables and nobody noticed. Chidi, show our analyst how to never make this mistake, starting from the very beginning.”</i> (The scene is <b>imagined</b>, but both totals are real. You will reproduce them from TradeFlow’s records in this lesson.) Chidi does not open a query. He picks up a marker, draws a grid on the whiteboard, and asks one question: <b>“What does one row stand for?”</b>`,
  steps: [
    {
      type: 'explain',
      title: 'Tables, rows and columns: the school register',
      body: `<p>Picture a school register. Each <b>row</b> is one pupil. Each <b>column</b> is one fact about the pupils: name, class, date of birth. The whole page is a <b>table</b>.</p>
<p>That is all a table is: a grid where every row is one <b>thing</b> and every column is one <b>fact</b> about that thing. TradeFlow keeps its data in eight such tables. Here they are, with the sentence that matters most for each one.</p>
<table class="mini">
<tr><th>Table</th><th>Rows</th><th>One row stands for…</th></tr>
<tr><td><code>customers</code></td><td>2,000</td><td>one customer</td></tr>
<tr><td><code>regions</code></td><td>50</td><td>one sales region</td></tr>
<tr><td><code>employees</code></td><td>200</td><td>one member of staff</td></tr>
<tr><td><code>products</code></td><td>150</td><td>one product for sale</td></tr>
<tr><td><code>orders</code></td><td>10,000</td><td>one order placed by a customer</td></tr>
<tr><td><code>order_items</code></td><td>25,000</td><td>one <b>line</b> of an order: one product, in some quantity</td></tr>
<tr><td><code>payments</code></td><td>10,000</td><td>one payment, made for one order</td></tr>
<tr><td><code>deliveries</code></td><td>9,500</td><td>one delivery of one order</td></tr>
</table>
<div class="callout analogy"><b>The big idea:</b> before you use any table, finish this sentence out loud: <b>“In this table, each row stands for one ___.”</b> This is called the table’s <b>grain</b>. If you cannot finish the sentence, you do not yet understand the table, and any number you build from it is a guess.</div>
<p>Notice that <code>order_items</code> has 25,000 rows while <code>orders</code> has 10,000. The two tables are about the same shopping, but their rows stand for different things. Keep that in mind. It is the whole story of this lesson.</p>`
    },
    {
      id: 'fd-3-2-c1',
      type: 'check',
      title: 'Chidi points at the order_items table and asks: what does one row stand for?',
      body: `<p>Use the table above, and think about why the table has 25,000 rows when there are only 10,000 orders.</p>`,
      options: [
        'One order',
        'One product in the catalogue',
        'One customer’s whole buying history',
        'One line of an order: one product, with its quantity and price, on one order'
      ],
      answer: 3,
      why: [
        'If a row were an order, the table would have 10,000 rows, the same as orders. It has 25,000, because most orders have several lines.',
        'The catalogue is the products table, which has 150 rows. order_items records what was bought, not what exists for sale.',
        'A customer’s history would be many orders, and it would not carry a single quantity and a single price.',
        'Yes. An order can contain several products, and each product on it gets its own row. That is why 10,000 orders turn into 25,000 lines.'
      ]
    },
    {
      type: 'explain',
      title: 'Keys: how rows find each other',
      body: `<p>Back to the school register. Two pupils can have the same name, so the school gives every pupil a <b>unique admission number</b>. That number is the pupil’s identity.</p>
<p>A <b>primary key</b> is exactly that: a column whose value is <b>different on every row and never blank</b>, so it names exactly one row. In TradeFlow, <code>order_id</code> in the <code>orders</code> table is a primary key: 10,000 rows, 10,000 different values. Names are not keys. In the customers table, 47 customers share a name with someone else, so a name cannot tell you <i>which</i> customer you mean. The <code>customer_id</code> can.</p>
<p>A <b>foreign key</b> is a column that holds the primary key of a row in <i>another</i> table. It is a pointer. Each row in <code>orders</code> has a <code>customer_id</code>, and that number points to one row in <code>customers</code>. Each row in <code>orders</code> also has an <code>employee_id</code>, pointing to the member of staff who handled it.</p>
<div class="callout analogy"><b>The link table.</b> One order can contain many products, and one product can appear on many orders. A single pointer cannot describe that, so <code>order_items</code> sits in the middle. Each of its rows holds two pointers, an <code>order_id</code> and a <code>product_id</code>. Think of it as a list that says: <i>“this order contains this product, this many times.”</i> The same <code>order_id</code> repeats on several rows, which is why it is a foreign key there, and not a primary key. (<code>order_item_id</code> is the primary key of that table.)</div>
<p>What if a pointer points at nothing? A row whose foreign key has no matching row in the other table is called an <b>orphan</b>. An order line for an order that does not exist would be an orphan, and it would be a serious problem. <b>Here is the good news:</b> TradeFlow has none. Every order line belongs to a real order and a real product, every order to a real customer and a real employee, and every payment and delivery to a real order.</p>
<div class="callout watch"><b>Not every gap is an orphan.</b> 18 of TradeFlow’s 2,000 customers have never placed an order. That is fine. Nothing is pointing at nothing: those customers simply have no orders yet. An orphan is a <i>child</i> row with a missing <i>parent</i>, never the other way round.</div>`
    },
    {
      type: 'explain',
      title: 'Follow one order across the tables',
      body: `<p>Chidi now does what experienced analysts do: he picks one real row and follows it everywhere. Take <b>order 1</b>.</p>
<table class="mini">
<tr><th>Table</th><th>What the row for order 1 says</th></tr>
<tr><td><code>orders</code></td><td>Placed 2025-11-28, status Completed, <code>customer_id</code> 1473, <code>employee_id</code> 146</td></tr>
<tr><td><code>customers</code> (row 1473)</td><td>Erica Oconnell, Kenya</td></tr>
<tr><td><code>employees</code> (row 146)</td><td>Stephanie Stone, a Support Agent</td></tr>
<tr><td><code>order_items</code> (3 rows)</td><td>1 × Hand Sanitizer at 12,384.57; 2 × Vacuum Flask at 27,401.27; 4 × Non-Stick Frying Pan at 44,878.78</td></tr>
<tr><td><code>payments</code></td><td>One payment, by Card, 246,702.23, Paid</td></tr>
<tr><td><code>deliveries</code></td><td>Delivered, dispatched 2025-11-28, arrived 2025-11-30</td></tr>
</table>
<p>Check the sums yourself: 12,384.57 + 2 × 27,401.27 + 4 × 44,878.78 = 12,384.57 + 54,802.54 + 179,515.12 = <b>246,702.23</b>. The three lines add up to exactly the one payment. The structure is telling a consistent story: one order, three lines, one payment, one delivery.</p>
<p>Count the rows: <b>one</b> row in <code>orders</code>, <b>three</b> in <code>order_items</code>, <b>one</b> in <code>payments</code>, <b>one</b> in <code>deliveries</code>. Same order, different numbers of rows, because each table has a different grain.</p>`
    },
    {
      type: 'explain',
      title: 'Order 2: the links work, but the story is odd',
      body: `<p>Now follow <b>order 2</b>, and look for anything that does not feel right.</p>
<ul>
<li>It was placed on <b>2024-05-02</b> and its status is <b>Cancelled</b>.</li>
<li>It has three lines, and one payment: <b>325,801.21</b> by Cash on Delivery, marked <b>Paid</b>.</li>
<li>There is <b>no row in <code>deliveries</code></b> for it.</li>
<li>Its customer, number 781, signed up on <b>2026-01-24</b>, which is 632 days <i>after</i> the order was placed.</li>
<li>The employee who handled it, number 120, was hired on <b>2026-06-08</b>, 767 days after the order.</li>
</ul>
<p>Every pointer works. Every key finds its row. The <b>structure</b> is sound. But the <b>content</b> raises questions: how can someone order before they exist as a customer, or a person handle an order before they were hired? And why is a cancelled order marked as paid?</p>
<p>These are not freak cases. In TradeFlow’s records, <b>5,037</b> of the 10,000 orders are dated before the customer’s signup date. There is no delivery row for 500 orders, and all 500 are Cancelled, which makes sense: nothing was sent. Good structure does not guarantee good data. Lesson 3.4 teaches you how to sort such findings into the ones that are errors, the ones that are real but odd, and the ones that need a question. For now, just notice that <b>following one real row end to end is the fastest way to find them</b>.</p>`
    },
    {
      id: 'fd-3-2-ex1',
      type: 'exercise',
      kind: 'order',
      title: 'Walk the keys: the name and category of the third line of order 1',
      body: `<p>Someone asks: <i>“What is the name and category of the third product line on order 1?”</i> The answer is spread across two tables. These six steps show how to find it, but they are jumbled. Use the arrows to put them in the order you would do them.</p>`,
      steps: [
        'Say what you need: the product name and category for the third line of order 1',
        'Go to the order_items table and find the rows whose order_id is 1 (there are three)',
        'Pick the third of those rows, the one with order_item_id 20653, and read its product_id, which is 61',
        'Go to the products table, which is the table that product_id points to',
        'Find the one row whose product_id is 61 (a primary key, so there is exactly one)',
        'Read its product_name and category: Non-Stick Frying Pan, in Home & Kitchen'
      ],
      why: [
        'Always begin by stating the exact question, so you know what you are looking for.',
        'The lines of an order live in order_items, and order_id is the pointer back to the order.',
        'Each line holds a second pointer, the product_id. That is the number you carry to the next table.',
        'A foreign key always points to a primary key in some other table. Here, product_id points to products.',
        'Because product_id is a primary key in products, it finds exactly one row, never two.',
        'Now you can read the answer straight from the row you landed on.'
      ],
      hints: [
        'Start with the question, move to the table that holds the lines, pick the line, carry its pointer to the next table, find the row, and read the answer.',
        'The order is: state the question, find order 1’s lines, pick the third and read its product_id, go to products, find product 61, read the name and category.'
      ],
      solution: `<p>The path is: <b>state the question</b>, <b>find the lines</b> of order 1 in order_items, <b>pick the third</b> and read its product_id (61), <b>go to products</b>, <b>find product 61</b>, and <b>read</b> the name and category. The answer is <b>Non-Stick Frying Pan, Home & Kitchen</b>. Every question that spans two tables follows this same shape: find the row, carry its pointer, land on the next row.</p>`
    },
    {
      type: 'explain',
      title: 'The grain trap: how 1,581,981,450.50 became 4,283,391,877.84',
      body: `<p>Now Chidi can explain the mystery. Remember the grains: <code>payments</code> has <b>one row per order</b> (10,000 rows). <code>order_items</code> has <b>one row per line</b> (25,000 rows). Orders have between 2 and 7 lines, and 2.5 on average.</p>
<p>Someone wanted revenue by product, so they joined the two tables on <code>order_id</code>, then added up the payment amounts. Think about what the join does. Order 1 has <b>one</b> payment of 246,702.23 and <b>three</b> lines. Joining them gives three rows, and the payment is copied onto each. Add them up and order 1 now counts as 246,702.23 × 3 = <b>740,106.69</b>. It has been <b>triple-counted</b>.</p>
<p>The same thing happens to every order, each one multiplied by its own number of lines. The payments table on its own adds up to <b>1,581,981,450.50</b>. After the join, the same column adds up to <b>4,283,391,877.84</b>, which is 2.71 times as much. (It is 2.71 and not 2.5 because the bigger payments tend to sit on orders with more lines, so they are repeated more often.)</p>
<div class="callout watch"><b>The rule.</b> When you combine tables whose rows stand for different things, values from the one-row-per-order side get repeated once per line. Before adding anything up, ask: <b>what does one row stand for in the combined table?</b> If it changed, your totals may have changed with it. A sanity check costs ten seconds: does the total still match the total from the original table? Here it does not, and that mismatch is the alarm.</div>
<p>The fix is not complicated. Either add up the payments <i>before</i> joining, or add up the <i>lines</i> (quantity × unit price, which also comes to 1,581,981,450.50) and never touch the payment column at the line level. You will learn exactly how in the SQL and Python tracks. This lesson is about <b>seeing the trap before you fall in</b>.</p>`
    },
    {
      id: 'fd-3-2-c2',
      type: 'check',
      title: 'A colleague counts the rows in order_items and tells the CEO: “We have had 25,000 orders.” What is wrong?',
      body: `<p>Think about what one row stands for in that table.</p>`,
      options: [
        'Nothing is wrong, because each row is an order',
        'The 25,000 rows are order lines, not orders. The orders table shows 10,000 orders',
        'The count is right, but it should have been called 25,000 customers',
        'The rows in order_items are payments, so 25,000 is the number of payments'
      ],
      answer: 1,
      why: [
        'Each row is one line of an order. An order with three products has three rows, so counting rows overstates the number of orders.',
        'Yes. Counting rows counts lines. The number of orders is the number of rows in orders (10,000), or the number of different order_id values in order_items, which is also 10,000.',
        'A customer is one row in customers, which has 2,000 rows. Rows in order_items do not stand for people.',
        'Payments live in their own table, with one payment per order, so there are 10,000 of them, not 25,000.'
      ]
    },
    {
      id: 'fd-3-2-ex2',
      type: 'exercise',
      kind: 'sort',
      title: 'What does one row stand for?',
      body: `<p>Each item below describes a real TradeFlow table, either by its size or by the columns it holds. Sort every item under the thing that one row of that table stands for.</p>`,
      buckets: ['One customer', 'One order', 'One line of an order', 'One payment', 'One delivery'],
      items: [
        { text: 'The table with 2,000 rows', bucket: 0, why: 'customers has 2,000 rows, one per customer.' },
        { text: 'The table whose rows hold an email and a signup_date', bucket: 0, why: 'Emails and signup dates describe a customer.' },
        { text: 'The table with 10,000 rows that holds order_status and order_date', bucket: 1, why: 'orders has one row per order, with its date and status.' },
        { text: 'The table where each row holds the customer_id and employee_id of the order', bucket: 1, why: 'The two pointers live on the order itself, so the grain is one order.' },
        { text: 'The table with 25,000 rows', bucket: 2, why: 'order_items has 25,000 rows, one per line.' },
        { text: 'The table whose rows hold a quantity and a unit_price for one product on one order', bucket: 2, why: 'A quantity of one product on one order is a line.' },
        { text: 'The table whose rows hold a payment_method and an amount', bucket: 3, why: 'payments holds one payment per order, with how it was paid and how much.' },
        { text: 'The table with 10,000 rows that holds payment_status (Paid, Pending, Refunded, Failed)', bucket: 3, why: 'The status describes the payment, so the grain is one payment.' },
        { text: 'The table with 9,500 rows', bucket: 4, why: 'deliveries has 9,500 rows, fewer than the 10,000 orders, because 500 orders have no delivery.' },
        { text: 'The table whose rows hold a dispatch_date and a delivery_date', bucket: 4, why: 'Dispatch and arrival dates describe one delivery.' }
      ],
      hints: [
        'Match each clue to a table: sizes (2,000, 10,000, 25,000, 9,500) and the columns it holds (email, status, quantity, amount, dates).',
        'There are two clues for each of the five tables. The two that mention 10,000 rows are different tables, so look at the columns they describe.'
      ],
      solution: `<p><b>One customer:</b> the 2,000-row table, and the table with email and signup_date.<br><b>One order:</b> the table with order_status and order_date, and the one holding the customer and employee pointers.<br><b>One line of an order:</b> the 25,000-row table, and the one with quantity and unit_price.<br><b>One payment:</b> the table with payment_method and amount, and the one with payment_status.<br><b>One delivery:</b> the 9,500-row table, and the one with dispatch and delivery dates.</p>`
    },
    {
      id: 'fd-3-2-ex3',
      type: 'exercise',
      kind: 'pick',
      title: 'Keys, links and orphans',
      body: `<p>Tick <b>every</b> statement that is true about TradeFlow’s tables.</p>`,
      options: [
        'order_id in the orders table is a primary key: every row has a different value',
        'order_id in the order_items table is a primary key',
        'product_id in order_items is a foreign key that points to product_id in products',
        'An orphan is a row whose foreign key points to a row that does not exist, and TradeFlow’s order lines contain none',
        'The 18 customers who have never ordered are orphans',
        'Two customers with the same name must be the same person, so customer_name works as a key'
      ],
      correct: [0, 2, 3],
      why: [
        'True. 10,000 orders, 10,000 different order_id values, none blank.',
        'False. An order with three lines has the same order_id on three rows, so the values repeat. In order_items it is a foreign key pointing back to orders.',
        'True. Each line points to the product it is for, and every one of those pointers finds a real product.',
        'True. An orphan is a child row with a missing parent. Every order line in TradeFlow belongs to a real order.',
        'False. They are parents without children, which is perfectly normal. They are customers who have not ordered yet.',
        'False. 47 customers share a name with someone else, so a name cannot tell you which customer is meant. That is exactly why customer_id exists.'
      ],
      hints: [
        'A primary key never repeats. A foreign key may repeat, because many rows can point to the same parent.',
        'Three statements are true. Be careful with orphans: ask which row is the child and which is the parent.'
      ],
      solution: `<p>True: order_id is a primary key in <code>orders</code>; <code>product_id</code> in <code>order_items</code> is a foreign key to <code>products</code>; and an orphan is a row pointing at a missing row, of which TradeFlow’s order lines have none. False: <code>order_id</code> repeats in <code>order_items</code>, so it is not a primary key there; customers without orders are not orphans; and names repeat, so they cannot serve as keys.</p>`
    },
    {
      type: 'explain',
      title: 'Structured, semi-structured and unstructured data',
      body: `<p>Everything so far lives in neat tables. Most of the data in the world does not.</p>
<ul>
<li><b>Structured</b> data fits rows and columns, with the same columns for every row. All eight TradeFlow tables are structured, and so is almost anything in a spreadsheet or a database.</li>
<li><b>Semi-structured</b> data has some organisation, but not a fixed grid. Think of a message from an app, written as labelled fields where one record has a field another does not, or an email: the sender, subject and date are labelled, but the body is free text.</li>
<li><b>Unstructured</b> data has no built-in grid at all: free-typed text, photos, audio recordings, video.</li>
</ul>
<p>TradeFlow’s records contain no reviews, photos or recordings, so the examples that follow are <b>imagined</b>. A customer typing “the parcel arrived crushed” into a feedback box is unstructured. A photo of that crushed parcel is unstructured. They hold real information, but you cannot average them or group them until somebody turns them into columns, for example by tagging each review as “damaged”, “late” or “fine”. That conversion is real work, and it is why tidy tables are the usual starting point for an analyst.</p>
<div class="callout tip"><b>Quick test:</b> can you picture it as a grid where every row has the same columns? If yes, it is structured. If it has labels but the labels vary from record to record, it is semi-structured. If it is just text, images or sound, it is unstructured.</div>`
    },
    {
      id: 'fd-3-2-ex4',
      type: 'exercise',
      kind: 'sort',
      title: 'Structured, semi-structured or unstructured?',
      body: `<p>Sort each item. The first two are real TradeFlow data. The rest are <b>imagined</b> examples.</p>`,
      buckets: ['Structured', 'Semi-structured', 'Unstructured'],
      items: [
        { text: 'TradeFlow’s orders table (10,000 rows, the same five columns on every row)', bucket: 0, why: 'A fixed grid. Every row has the same columns.' },
        { text: 'TradeFlow’s payments table', bucket: 0, why: 'Also a fixed grid, with the same columns on every row.' },
        { text: 'A spreadsheet of stock counts with the columns product, warehouse and units (imagined)', bucket: 0, why: 'Fixed rows and columns, so structured.' },
        { text: 'A file from a payment app where some records carry a “refund” field and others do not (imagined)', bucket: 1, why: 'Labelled fields, but the set of fields changes from record to record. Semi-structured.' },
        { text: 'An email, with labelled sender, subject and date, and a free-text body (imagined)', bucket: 1, why: 'Part labelled, part free text. Semi-structured.' },
        { text: 'A customer typing “the parcel arrived crushed” in a feedback box (imagined)', bucket: 2, why: 'Free text with no grid. Unstructured until someone tags it.' },
        { text: 'A photo of a damaged parcel (imagined)', bucket: 2, why: 'An image has no rows or columns. Unstructured.' },
        { text: 'A recording of a customer support call (imagined)', bucket: 2, why: 'Audio is unstructured, however useful it is.' }
      ],
      hints: [
        'Ask: does every record have the same columns (structured), labels that vary (semi-structured), or no labels at all (unstructured)?',
        'Three items are structured, two are semi-structured, and three are unstructured.'
      ],
      solution: `<p><b>Structured:</b> the orders table, the payments table, the stock spreadsheet.<br><b>Semi-structured:</b> the payment-app file with varying fields, and the email.<br><b>Unstructured:</b> the typed complaint, the photo, and the call recording.</p>`
    },
    {
      id: 'fd-3-2-ex5',
      type: 'exercise',
      kind: 'rubric',
      title: 'Sketch the tables of an organisation you know',
      body: `<p>Think of a place you know: a school, a shop, a clinic, a football club, a market stall. Sketch the tables it would need. Describe <b>at least three tables</b>. For each, say <b>what one row stands for</b>, and name a column that works as its <b>primary key</b>. Then show <b>one link</b> between two tables, by naming the foreign key and the table it points to. Aim for at least 80 words.</p>`,
      placeholder: 'My organisation is... Table 1: ... Each row stands for one... Its primary key is... The link: the ... column in ... points to ...',
      minWords: 80,
      criteria: [
        'You described at least three tables',
        'For every table, you said what one row stands for, in a complete sentence',
        'Each table has a sensible primary key, a column that is different on every row',
        'You named at least one foreign key and said which table and key it points to',
        'You noticed whether two of your tables have different grains, such as one row per pupil against one row per attendance record'
      ],
      pass: 4,
      hints: [
        'Start with the things the organisation keeps track of, for example pupils, classes and attendance records. Each of those is a table.',
        'For the link, pick a table that mentions something from another table, such as an attendance row that records which pupil was present.'
      ],
      solution: `<p>A model answer, for a school:</p>
<p>“I would have three tables. <b>pupils</b>: each row stands for one pupil, with <code>pupil_id</code> as the primary key. <b>classes</b>: each row stands for one class, with <code>class_id</code> as the primary key. <b>attendance</b>: each row stands for one pupil on one day, with <code>attendance_id</code> as the primary key. The attendance table has a <code>pupil_id</code> column, which is a foreign key pointing to <code>pupils</code>, and it repeats, because a pupil appears once for each day. The grains are different: there is one row per pupil in pupils, but about 190 rows per pupil per year in attendance. If I joined the two tables and then counted rows, I would be counting attendance records and not pupils, the same trap as in TradeFlow.”</p>`
    },
    {
      type: 'explain',
      title: 'What you can do now',
      body: `<p>Back in the meeting. When Chidi asks what one row stands for, you can answer for every table. You explain that <code>payments</code> has one row per order and <code>order_items</code> has one row per line, so joining them and adding up payments repeats each payment once for every line. That is why Marketing’s 4,283,391,877.84 is 2.71 times too big, when it should match the 1,581,981,450.50 that Finance has. Amina asks you to write the check into the team’s routine: <i>“after any join, does the total still match?”</i></p>
<p>In this lesson you learned to:</p>
<ul>
<li>Describe any table by what one row stands for, its grain</li>
<li>Recognise primary keys, foreign keys, link tables and orphans</li>
<li>Follow a single row across tables to see how they connect</li>
<li>Spot the grain trap: values repeated when tables of different grain are combined</li>
<li>Tell structured, semi-structured and unstructured data apart</li>
</ul>
<p><b>Interview-style questions:</b></p>
<ol>
<li>What is a primary key, and what is a foreign key?</li>
<li>What does “the grain of a table” mean, and why does it matter?</li>
<li>After joining two tables, your revenue total is much higher than before. What do you suspect, and how do you check?</li>
<li>What is the difference between structured and unstructured data? Give an example of each.</li>
</ol>
<details><summary>Show model answers</summary>
<p><b>1.</b> A primary key is a column whose value is different on every row and never blank, so it identifies exactly one row, like <code>order_id</code> in an orders table. A foreign key is a column that holds the primary key of a row in another table, so it links the two, like <code>customer_id</code> in orders pointing to the customers table. A foreign key can repeat, because many rows can point to the same parent.</p>
<p><b>2.</b> The grain is what one row of the table stands for: one customer, one order, one order line. It matters because tables with different grains cannot be combined and summed without care. Knowing the grain tells you what a row count means and what a total means.</p>
<p><b>3.</b> I suspect the join repeated values from the one-row-per-order table once for every line. I check by comparing the total after the join to the total in the original table. If they differ, I fix it by adding up before the join, or by summing at the line level only.</p>
<p><b>4.</b> Structured data fits a fixed grid of rows and columns, like a table of orders in a database. Unstructured data has no such grid, like customer comments typed in free text, photos or call recordings. Unstructured data usually has to be turned into columns before it can be counted or averaged.</p>
</details>
<p><b>Coming next, Lesson 3.3: Where data comes from, and how it goes wrong.</b> You now know how data is arranged. But a table of perfect structure can still be wrong, because the numbers were put there by people and machines, and they make mistakes. Next you will learn where TradeFlow’s data comes from, who recorded it, why two departments can use the same word to mean different things, and how to trace any number back to its source.</p>`
    }
  ]
});
