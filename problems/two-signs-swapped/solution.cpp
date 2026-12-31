#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> places(n + 1);
    for (int i = 1; i <= n; i++) cin >> places[i][0] >> places[i][1] >> places[i][2];
    vector<int> open;
    int place = 1, before = 0, larger = 0, smaller = 0;
    while (place || !open.empty()) {
        while (place) {
            open.push_back(place);
            place = places[place][1];
        }
        const auto &here = places[open.back()];
        open.pop_back();
        if (before > here[0]) {
            if (!larger) larger = before;
            smaller = here[0];
        }
        before = here[0];
        place = here[2];
    }
    cout << smaller << ' ' << larger << '\n';
}
