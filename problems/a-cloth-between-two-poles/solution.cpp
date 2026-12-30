#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<long long, int>> poles(n);
    for (int i = 0; i < n; i++) {
        cin >> poles[i].first;
        poles[i].second = i;
    }
    sort(poles.rbegin(), poles.rend());

    long long best = 0;
    int first = n, last = -1;
    for (auto [height, place] : poles) {
        first = min(first, place);
        last = max(last, place);
        best = max(best, height * max(place - first, last - place));
    }
    cout << best << '\n';
}
