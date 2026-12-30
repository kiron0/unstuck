#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> places(n);
    for (int& place : places) cin >> place;
    sort(places.begin(), places.end());

    auto nextFrom = [&](vector<int>::iterator from, int distance) {
        return lower_bound(from, places.end(), *from + distance);
    };
    auto fits = [&](int distance) {
        auto at = places.begin();
        for (int placed = 1; placed < k; placed++) {
            at = nextFrom(at, distance);
            if (at == places.end()) return false;
        }
        return true;
    };

    int distance = 0;
    for (int step = 1 << 29; step; step /= 2) {
        if (distance + step <= 1000000000 && fits(distance + step)) distance += step;
    }
    cout << distance << '\n';
    auto at = places.begin();
    for (int placed = 0; placed < k; placed++) {
        cout << (placed ? " " : "") << *at;
        if (placed < k - 1) at = nextFrom(at, distance);
    }
    cout << '\n';
}
