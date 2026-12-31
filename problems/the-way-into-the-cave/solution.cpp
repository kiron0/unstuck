#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string report;
    cin >> report;
    stringstream steps(report);
    vector<string> way;
    string step;
    while (getline(steps, step, '/')) {
        if (step.empty() || step == ".") continue;
        if (step != "..") way.push_back(step);
        else if (!way.empty()) way.pop_back();
    }
    if (way.empty()) cout << '/';
    for (const string &name : way) cout << '/' << name;
    cout << '\n';
}
