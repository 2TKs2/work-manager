import Foundation

/// The App Group through which the app, the share extension and the widget
/// exchange data. This file is a member of all three targets.
enum AppGroup {
    /// Hard to change after ship: data already written would be stranded in the
    /// old container.
    static let declaredId = "group.com.twotk.workmanager"

    /// A sideloading tool signs the app for another Apple ID and may have to
    /// register the group under a longer name. iOS then opens only that one, and
    /// the provisioning profile inside the bundle names it. A build from the App
    /// Store or the Simulator contains no profile.
    static let id: String = {
        guard let url = Bundle.main.url(forResource: "embedded", withExtension: "mobileprovision"),
              let profile = try? Data(contentsOf: url) else {
            return declaredId
        }
        return id(inProfile: profile)
    }()

    static func id(inProfile profile: Data) -> String {
        // The profile is a property list wrapped in a binary signature.
        guard let start = profile.range(of: Data("<?xml".utf8)),
              let end = profile.range(of: Data("</plist>".utf8), in: start.lowerBound..<profile.endIndex),
              let plist = try? PropertyListSerialization.propertyList(
                from: Data(profile[start.lowerBound..<end.upperBound]),
                options: [],
                format: nil
              ) as? [String: Any],
              let entitlements = plist["Entitlements"] as? [String: Any],
              let groups = entitlements["com.apple.security.application-groups"] as? [String],
              !groups.contains(declaredId) else {
            return declaredId
        }
        return groups.first { $0.hasPrefix(declaredId) } ?? groups.first ?? declaredId
    }
}
