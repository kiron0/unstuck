#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> lows;
    while (n--) {
        string action;
        cin >> action;
        if (action == "put") {
            int weight;
            cin >> weight;
            lows.push_back(lows.empty() ? weight : min(weight, lows.back()));
        } else if (action == "take") {
            lows.pop_back();
        } else if (lows.empty()) {
            cout << "none\n";
        } else {
            cout << lows.back() << '\n';
        }
    }
}
