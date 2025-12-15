export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">SF</span>
              </div>
              <span className="font-bold text-xl text-foreground">Smart Food Finder</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Discover the best restaurants and cuisines in your city. Your perfect meal is just a click away.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              {["About Us", "Careers", "Team", "Blog"].map((item) => (
                <li key={item}>
                  <button className="text-muted-foreground hover:text-primary transition-colors text-sm">{item}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2">
              {["Help & Support", "Partner with us", "Ride with us", "Report"].map((item) => (
                <li key={item}>
                  <button className="text-muted-foreground hover:text-primary transition-colors text-sm">{item}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Terms & Conditions", "Cookie Policy", "Privacy Policy", "Refund Policy"].map((item) => (
                <li key={item}>
                  <button className="text-muted-foreground hover:text-primary transition-colors text-sm">{item}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">© 2025 Smart Food Finder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
