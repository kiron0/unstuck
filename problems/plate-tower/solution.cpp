#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string log;
    cin >> log;

    vector<int> obstacles = {-1};
    map<int, int> parts;
    for (int step = 0; step < (int)log.size(); step++) {
        int open = obstacles.back();
        if (open < 0 || !islower(log[step]) || log[open] != toupper(log[step])) {
            obstacles.push_back(step);
            continue;
        }
        obstacles.pop_back();
        parts[step - obstacles.back()]++;
    }

    if (parts.empty()) cout << "0 0\n";
    else cout << parts.rbegin()->first << ' ' << parts.rbegin()->second << '\n';
}
