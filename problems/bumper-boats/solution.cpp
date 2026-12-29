#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> energy(n);
    for (int& amount : energy) cin >> amount;
    string directions;
    cin >> directions;

    vector<int> waiting;
    bool moving = false;
    for (int boat = 0; boat < n; boat++) {
        if (directions[boat] == '>') {
            waiting.push_back(boat);
            continue;
        }
        while (!waiting.empty() && energy[boat] > 0) {
            int other = waiting.back(), loss = min(energy[boat], energy[other]);
            energy[boat] -= loss;
            energy[other] -= loss;
            if (energy[other] == 0) waiting.pop_back();
        }
    }
    for (int boat = 0; boat < n; boat++) {
        if (energy[boat] == 0) continue;
        cout << boat + 1 << ' ' << energy[boat] << '\n';
        moving = true;
    }
    if (!moving) cout << 0 << '\n';
}
