#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

unordered_map<long long, int> points;
vector<int> parents;
int groups = 0;

int point(long long name) {
    auto [place, added] = points.try_emplace(name, parents.size());
    if (added) {
        parents.push_back(parents.size());
        groups++;
    }
    return place->second;
}

int find_group(int item) {
    while (parents[item] != item) {
        parents[item] = parents[parents[item]];
        item = parents[item];
    }
    return item;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        long long row, column;
        cin >> row >> column;
        int first = find_group(point(row * 2));
        int second = find_group(point(column * 2 + 1));
        if (first == second) continue;
        parents[first] = second;
        groups--;
    }
    cout << n - groups << "\n";
}
