#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> first(n), second(n), path;
    for (int& hall : first) cin >> hall;
    for (int& hall : second) cin >> hall;

    vector<int> left(n + 1), right(n + 1);
    int done = 0;
    for (int hall : first) {
        int last = 0;
        while (!path.empty() && path.back() == second[done]) {
            last = path.back();
            path.pop_back();
            done++;
        }
        if (last) right[last] = hall;
        else if (!path.empty()) left[path.back()] = hall;
        path.push_back(hall);
    }

    vector<int> order, open = {first[0]};
    while (!open.empty()) {
        int hall = open.back();
        open.pop_back();
        order.push_back(hall);
        if (left[hall]) open.push_back(left[hall]);
        if (right[hall]) open.push_back(right[hall]);
    }
    for (int i = n - 1; i >= 0; i--) cout << order[i] << (i ? ' ' : '\n');
}
