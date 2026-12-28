# Research group website

Visit **[edisonly1.github.io/mlwebsite](https://edisonly1.github.io/mlwebsite)** 🚀

Website of a student-led machine learning research group, built with the
[Lab Website Template](https://github.com/greenelab/lab-website-template)
([documentation](https://greene-lab.gitbook.io/lab-website-template-docs)).
Content is written in Markdown and YAML; GitHub Actions builds the site and
publishes it with GitHub Pages.

## Placeholders

Text in `[square brackets]` still needs replacing. To list the files that have
placeholders:

```bash
grep -rli placeholder _config.yaml _data _members images index.md */index.md
```

## Where things live

| To change                                   | Edit                                               |
| ------------------------------------------- | -------------------------------------------------- |
| Optional group name, subtitle, description, footer links | `_config.yaml`                        |
| Home: About us and Get involved text        | `index.md`                                         |
| Home: recent news                           | `_data/news.yaml`                                  |
| Research: publications                      | `_data/sources.yaml` (or ORCID iDs in `_data/orcid.yaml`) |
| Projects (none yet; sections appear once added) | `_data/projects.yaml`, figures in `images/projects/` |
| People                                      | one file per person in `_members/`                 |
| Blog                                        | one file per post in `_posts/`                     |
| Join Us text                                | `join/index.md` (email address: `_config.yaml`)    |
| Page introductions                          | `blog/`, `people/` `index.md`                      |
| Colors and fonts                            | `_styles/-theme.scss`                              |
| Member roles, button/link types             | `_data/types.yaml`                                 |

Each data file starts with comments listing its fields. The placeholder
entries also work as templates to copy.

## Adding content

**A person.** Copy an existing file in `_members/` (e.g. `neel-marripalapu.md`)
to `_members/firstname-lastname.md`. People are listed as text (name, role,
school), without photos. `role` decides the People section (`organizer` → Student organizers, any other
role → Members); roles include `high-school` and `undergrad`. Add `group: alum`
when someone leaves.

```yaml
---
name: Jane Doe
role: undergrad
affiliation: Example University
interests:
  - Reinforcement learning
  - Interpretability
links:
  github: janedoe
---
Short bio in Markdown.
```

**A blog post.** Create `_posts/YYYY-MM-DD-short-title.md`; its address becomes
`/YYYY/MM/DD/short-title.html`. Give it one of the topic tags that the Blog page
filters by (listed in `blog/index.md`), plus any others. `author` is the member's
file name. Set `description` to the short preview shown on Home and Blog; it is
also used in page metadata. The `placeholder-*.md` files in `_drafts/` are templates to copy.

```yaml
---
title: What we learned reproducing paper X
author: jane-doe
tags: [independent-notes, reproducibility]
---
```

Posts in `_drafts/` are not published. Preview them with
`bundle exec jekyll serve --drafts`. To publish one, move it to `_posts/` and add
the date to its file name. A post shows an update date only if its front matter has
`last_modified_at: YYYY-MM-DD`.

The illustrated posts are HTML inside `<section class="mlnote">`, styled by
`_styles/article.scss`. `_scripts/article.js` runs their figures and exercises.
`related:` in the front matter adds a link to a companion post, and shows nothing
until that post is published. They came from `ML-blog-illustrated/`, which holds
private notes, so the site and Git both ignore that folder.

**A news item.** Add an entry to `_data/news.yaml`. The Home page shows the
five most recent.

Keep it to one short sentence about a milestone, with direct links shown as
[Label] (a paper's OpenReview/arXiv page, the GitHub repo for a release, slides
for a talk, a blog post that explains the work). A general update needs no link.

```yaml
- date: 2027-01-20
  text: Our paper *Short Title* was accepted at NeurIPS 2027.
  links:
    Paper: https://openreview.net/forum?id=...
    Blog: 2027/01/20/short-title.html
```

**A project.** There are none yet, so the Research page shows only
Publications. Replace the `[]`
in `_data/projects.yaml` with an entry (an experimental figure saved in
`images/projects/` plus its GitHub repo) and a Projects section appears on the
Research page.

```yaml
- title: Project name
  subtitle: Jane Doe, John Roe · since 2026
  image: images/projects/project-name.png
  caption: Validation accuracy vs. training steps for our method and two baselines.
  description: One or two sentences on the question, approach and main result.
  repo: your-org/project-name      # shows a GitHub button and the repo's topics
  buttons:
    - type: paper
      link: https://arxiv.org/abs/xxxx.xxxxx
```

**A publication.** `_data/sources.yaml` lists the group's papers with their
titles, authors, venues, years, summaries and PDFs; the example.org code links are
still placeholders to replace. A summary is a one-sentence TL;DR of about 15–25 words
in plain English, led by the method's name or "We" and a verb, with one key result
("Claim-ID checks whether…", "We audit…"); no jargon, no semicolons, and don't
copy the abstract.
`type: conference` or `type: workshop` puts a paper under Conference Papers or
Workshop Papers; papers appear in the order of the file, so keep the newest first. Each
paper shows its title, authors, venue and year, an optional summary, and
PDF · Code links (any link you leave out is simply not shown).
With a DOI, the title, authors and year are fetched automatically (for arXiv
papers use their DOI, `doi:10.48550/arXiv.<id>`; add `year` to override the
arXiv year with the conference year):

```yaml
- id: doi:10.48550/arXiv.2401.00001
  type: workshop
  venue: EconML @ NeurIPS              # shown as "EconML @ NeurIPS 2026"
  summary: One sentence on the main contribution.   # optional
  pdf: https://arxiv.org/pdf/2401.00001
  code: https://github.com/your-org/your-repo
```

Or, without a DOI (e.g. an OpenReview paper), write the details yourself:

```yaml
- title: Paper title
  authors: [Jane Doe, John Roe]
  type: conference
  venue: ICLR
  year: 2026
  link: https://openreview.net/forum?id=...   # optional: link for the title
  pdf: https://...
```

The Research page is available by direct URL but is not in the navigation.

The cite process writes the result to `_data/citations.yaml` (don't edit that
file). It runs on GitHub on every push, or locally with `python _cite/cite.py`.

**A page.** Create `folder/index.md` with a `title` and `nav: {order: N}` in its
front matter to add it to the menu. Delete the folder to remove a page.

Internal links in Markdown should use `{{ 'research/' | relative_url }}` so they
keep working if the site lives under a sub-path (`username.github.io/repo/`).

## Preview locally

**With Docker** (the template's recommended way): start Docker Desktop, then run

```bash
./.docker/run.sh
```

and open <http://localhost:4000>. Pages rebuild as you save. Restart after
editing `_config.yaml`.

**Without Docker** you need Ruby 3+ and Python 3. On macOS with Homebrew:

```bash
brew install ruby python@3.11
export PATH="$(brew --prefix ruby)/bin:$PATH"
bundle install
bundle exec jekyll serve --livereload          # http://localhost:4000

# optional: regenerate publications after editing sources.yaml / orcid.yaml
python3.11 -m venv .venv && source .venv/bin/activate
pip install -r _cite/requirements.txt
python _cite/cite.py
```

## Deploy to GitHub Pages

1. Create an empty **public** repository on GitHub and push this folder to its
   `main` branch:
   ```bash
   git init -b main
   git add -A && git commit -m "Initial site"
   git remote add origin https://github.com/YOUR-ORG/YOUR-REPO.git
   git push -u origin main
   ```
2. **Settings → Actions → General → Workflow permissions**: choose
   *Read and write permissions* and tick *Allow GitHub Actions to create and
   approve pull requests*. Save.
3. **Actions → first-time-setup → Run workflow**. This creates the `gh-pages`
   branch.
4. **Settings → Pages**: Source *Deploy from a branch*, branch `gh-pages`,
   folder `/ (root)`. Save.
5. Wait about 3 minutes. The workflows build the site and put its address at
   the top of this README. If the page still says "Placeholder homepage", run
   **Actions → build-site → Run workflow**.

After that, every push to `main` rebuilds the site within a few minutes, and
pull requests get a preview link. Never edit the `gh-pages` branch by hand.

The address is `https://YOUR-ORG.github.io/YOUR-REPO/`. Name the repository
`YOUR-ORG.github.io` to serve the site at the root, or set a custom domain under
**Settings → Pages**. Optionally enable the **on-schedule** workflow under
Actions to refresh publications weekly via pull requests.

## Credits

Based on the [Lab Website Template](https://github.com/greenelab/lab-website-template)
by the Greene Lab (BSD 3-Clause, see `LICENSE.md`). `CITATION.cff` describes the
template itself.
