<img alt="Work Manager" src="docs/screens/banner.png"/>

<p align="center">
  <strong>
    A to-do list, time tracker and daily planner for focused personal work. Private, offline-first and open source.
  </strong>
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square"/></a>
</p>

<p align="center">
  Free and open source · No account · No tracking · Works offline
</p>

Work Manager is based on [Super Productivity](https://github.com/super-productivity/super-productivity) by Johannes Millan and its contributors, used under the [MIT license](LICENSE).

## :bulb: How it works

1. **Capture it.** Type `Call Anna @tomorrow 3pm` and the date is set. Pull in issues assigned to you from Jira, GitHub, GitLab and more.
2. **Plan your day.** Pick today's tasks and see them on the schedule, next to your calendar events.
3. **Focus.** Pick a task and start a Pomodoro, Flowtime or countdown session. Time is tracked on it, and a break reminder tells you when to step away.
4. **Finish the day.** Review what you got done, then log it: export a timesheet or send worklogs to Jira, GitLab, OpenProject or Redmine.

Built for one person's focused work, not team management. Your data stays on your device unless you choose to sync it.

## :computer: Downloads & Install

Work Manager is not in any app store. Look at the [releases of this repository](https://github.com/2TKs2/work-manager/releases), or [build it yourself](docs/wiki/2.12-Package-the-App.md). [Downloads and Install](docs/wiki/2.01-Downloads%20and%20Install.md) has the platform-specific notes.

## :heavy_check_mark: Features

- **Keep organized and focused!** Plan and categorize your tasks using sub-tasks, projects and tags and color code them as needed.
- **Plan ahead** with the **planner** and see your day laid out on the **schedule** timeline, next to your calendar events.
- Sort tasks visually on **boards**, like the built-in **Kanban** and **Eisenhower Matrix**, or build your own.
- Use **timeboxing** and **track your time**. Create time sheets and work summaries in a breeze to easily export them to your company's time tracking system.
- Helps you to **establish healthy & productive habits**:
  - A **break reminder** reminds you when it's time to step away.
  - The **anti-procrastination feature** helps you gain perspective when you really need to.
  - Need some extra focus? **Focus mode** offers **Pomodoro**, **Flowtime** and **countdown** sessions.
  - **Collect personal metrics** to see, which of your work routines need adjustments.
- Integrate with **Jira**, **Trello**, **GitHub**, **GitLab**, **Gitea**, **OpenProject**, **Linear**, **ClickUp**, **Redmine**, **Nextcloud Deck** and **Azure DevOps**. Auto import tasks assigned to you, plan the details locally, automatically create work logs, and get notified immediately, when something changes.
- Basic **CalDAV** integration.
- **Import your open tasks** from [Todoist](https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.20-Import-from-Todoist.md), [TickTick](https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.22-Import-from-TickTick.md) or [Microsoft To Do](https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.27-Import-from-Microsoft-To-Do.md).
- Back up and synchronize your data across multiple devices with **SuperSync**, **Dropbox** and **WebDAV** support. SuperSync is the sync service of the original Super Productivity project, end-to-end encrypted with a password only you hold, which you can also [host yourself](https://github.com/2TKs2/work-manager/tree/master/packages/super-sync-server).
- Attach context information to tasks and projects. Create **notes**, attach **files** or create **project-level bookmarks** for links, files, and even commands.
- Work Manager **respects your privacy** and **does NOT collect any data**. No account or registration is required. **You decide where you store your data!**
- Extend and restyle the app with **[plugins](https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.15-Develop-a-Plugin.md)** and **[custom themes](https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.09-Theming.md)**.
- Runs on **Linux**, **macOS**, **Windows**, **Android**, **iOS** and in the **browser**.
- It's **free** and **open source**.

And much more!

> [!NOTE]
> The web version has some limitations: See the **[Web App vs Desktop comparison](https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.05-Web-App-vs-Desktop.md)** for more details.

## :book: Documentation and Guides

<!-- Getting Started -->
<h3>Getting Started</h3>
<p><strong>Starting Point in the Docs:</strong><br>
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/1.01-First-Steps.md">First steps</a> •
  <a href="docs/public/explanation/your-first-week.md">Your first week</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.00-Reference.md">Reference</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.00-How_To.md">How-To</a>
</p>
<p><strong>Productivity Tips:</strong><br>
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.03-Keyboard-Shortcuts.md">Keyboard Shortcuts</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.04-Short-Syntax.md">Short Syntax</a>
</p>
<p><strong>Need Help?</strong><br>
  <a href="https://github.com/2TKs2/work-manager/issues">Open an issue</a>
</p>
<!-- Advanced Topics -->
<h3>Advanced Topics</h3>
<p>Here are some other topics covered in the
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/Home.md">documentation</a>:
</p>
<p><strong>Development:</strong><br>
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.11-Run-the-Development-Server.md">Run dev server</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.12-Package-the-App.md">Package the app</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.14-Build-for-Android.md">Build for Android</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.13-Run-with-Docker.md">Run with Docker</a>
</p>
<p><strong>Data Management:</strong><br>
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/4.23-Managing-Your-Data.md">User Data</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.07-Issue-Integration-Comparison.md">Issue Providers</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.08-Sync-Integration-Comparison.md">Sync Providers</a>
</p>
<p><strong>Customization:</strong><br>
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/2.15-Develop-a-Plugin.md">Plugins</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.09-Theming.md">Themes</a>
</p>
<p><strong>APIs:</strong><br>
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.01-API.md#1-sync-server-rest-api">Sync Server</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.01-API.md#2-plugin-api">Plugins</a> •
  <a href="https://github.com/2TKs2/work-manager/blob/master/docs/wiki/3.01-API.md#3-local-rest-api">REST</a>
</p>

## Privacy

Work Manager collects no data: there are no analytics, no tracking and no telemetry. Your tasks stay on your device unless you turn on a feature that sends them somewhere:

- **Sync** sends your data to the service you choose. SuperSync is run by the original Super Productivity project and receives your data end-to-end encrypted.
- **Integrations** (Jira, GitHub, calendars and others) and **plugins** talk directly to the services you connect.
- The desktop app asks GitHub once a day whether there is a new version. The request carries no information about you.

[Integrations](docs/wiki/4.24-Integrations.md#platform-and-privacy-notes) and [User Data](docs/wiki/3.06-User-Data.md) have the details.

## :hearts: Contributing

Report bugs and ideas in the [issues](https://github.com/2TKs2/work-manager/issues). Before opening a pull request, read [CONTRIBUTING.md](CONTRIBUTING.md) and follow the [commit message format](.github/CONTRIBUTING.md#commit-message-format).

The documentation is in this repository: [docs/wiki](docs/wiki/Home.md) and the newer pages in [docs/public](docs/public/README.md). The [documentation guide](docs/documentation-guide.md) has the rules for editing it.

## License

[MIT](LICENSE). Work Manager is based on [Super Productivity](https://github.com/super-productivity/super-productivity) by Johannes Millan and its contributors, used under the [MIT license](LICENSE).
