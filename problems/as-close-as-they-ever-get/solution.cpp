#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

vector<pair<long long, long long>> ducks;

long long solve(int from, int to) {
    if (to - from < 2) return 0;
    int middle = (from + to) / 2;
    long long total = solve(from, middle) + solve(middle, to);
    long long count = 0, sum = 0;
    int left = from;
    for (int right = middle; right < to; right++) {
        while (left < middle && ducks[left].first <= ducks[right].first) {
            count++;
            sum += ducks[left++].second;
        }
        total += count * ducks[right].second - sum;
    }
    inplace_merge(ducks.begin() + from, ducks.begin() + middle, ducks.begin() + to,
                  [](const auto& a, const auto& b) { return a.first < b.first; });
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    ducks.resize(n);
    for (auto& [speed, place] : ducks) cin >> place;
    for (auto& [speed, place] : ducks) cin >> speed;
    sort(ducks.begin(), ducks.end(), [](const auto& a, const auto& b) { return a.second < b.second; });
    cout << solve(0, n) << "\n";
}
