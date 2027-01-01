#include <iostream>
#include <map>
#include <string>
using namespace std;

map<char, int> stock;

int words() {
    int count = 0;
    for (auto& [letter, amount] : stock) {
        if (amount == 0) continue;
        amount--;
        count += 1 + words();
        amount++;
    }
    return count;
}

int main() {
    string stamps;
    cin >> stamps;
    for (char letter : stamps) stock[letter]++;
    cout << words() << "\n";
}
