#include <bits/stdc++.h>
using namespace std;

int main() {
    string wishes;
    cin >> wishes;
    queue<char> table;
    int left[2] = {};
    int stops[2] = {};
    for (char wish : wishes) {
        table.push(wish);
        left[wish == 'S']++;
    }
    while (left[0] && left[1]) {
        char wish = table.front();
        table.pop();
        int side = wish == 'S';
        if (stops[side]) {
            stops[side]--;
            left[side]--;
        } else {
            stops[1 - side]++;
            table.push(wish);
        }
    }
    cout << (left[1] ? "sea" : "mountains") << '\n';
}
